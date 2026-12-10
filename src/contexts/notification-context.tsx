"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { NotificationItem, NotificationType } from "@/types";
import { useAuth } from "./auth-context";
import { createClient } from "@/lib/supabase/client";
import {
  fetchNotificationsFromDB,
  insertNotificationToDB,
  markNotificationReadInDB,
  markAllNotificationsReadInDB,
  deleteNotificationFromDB
} from "@/lib/supabase/queries";
import { toast } from "sonner";

interface NotificationContextType {
  notifications: NotificationItem[];
  unreadCount: number;
  isLoading: boolean;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  createNotification: (notif: {
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    iconName?: string;
    color?: string;
    href?: string;
    metadata?: Record<string, any>;
  }) => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const supabase = createClient();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getInitialNotificationsForRole = (role?: string, userId?: string): NotificationItem[] => {
    if (role === "admin") {
      return [
        {
          id: "notif-adm-1",
          userId: userId || "demo-admin-user",
          type: "payment",
          title: "Tagihan Siap Diterbitkan",
          message: "Berkas AJB No. 2026-089 telah diverifikasi dan siap diterbitkan invoice.",
          iconName: "receipt",
          color: "blue",
          href: "/payments",
          isRead: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: "notif-adm-2",
          userId: userId || "demo-admin-user",
          type: "new_service_request",
          title: "Pengajuan Layanan Baru",
          message: "Klien Budi Santoso mengajukan Akta Jual Beli (AJB).",
          iconName: "inbox",
          color: "blue",
          href: "/layanan",
          isRead: false,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
      ];
    }
    if (role === "notaris") {
      return [
        {
          id: "notif-not-1",
          userId: userId || "demo-notaris-user",
          type: "verification",
          title: "Sertifikat SHM Selesai Diperiksa",
          message: "Pemeriksaan fisik sertifikat SHM Kebayoran Baru telah tuntas.",
          iconName: "shield-check",
          color: "emerald",
          href: "/files",
          isRead: false,
          createdAt: new Date().toISOString(),
        },
      ];
    }
    return [
      {
        id: "notif-cli-1",
        userId: userId || "demo-client-user",
        type: "document_status",
        title: "Selamat Datang di Portal Pemohon",
        message: "Lacak status pengajuan akta & layanan notaris Anda secara real-time.",
        iconName: "sparkles",
        color: "blue",
        href: "/layanan",
        isRead: false,
        createdAt: new Date().toISOString(),
      },
    ];
  };

  useEffect(() => {
    let isMounted = true;

    async function loadNotifications() {
      if (!user) {
        setNotifications([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      // 1. Load from localStorage first
      const localKey = `notarispro_notifications_${user.id}`;
      let localNotifs: NotificationItem[] = [];
      const saved = localStorage.getItem(localKey);
      if (saved) {
        try {
          localNotifs = JSON.parse(saved);
        } catch {}
      } else {
        localNotifs = getInitialNotificationsForRole(user.role, user.id);
        localStorage.setItem(localKey, JSON.stringify(localNotifs));
      }

      // 2. Fetch from DB if available
      try {
        const data = await fetchNotificationsFromDB(user.id);
        if (isMounted) {
          if (data && data.length > 0) {
            // Merge DB and local
            const combined = [...data];
            for (const ln of localNotifs) {
              if (!combined.some((n) => n.id === ln.id)) {
                combined.push(ln);
              }
            }
            combined.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            setNotifications(combined);
            localStorage.setItem(localKey, JSON.stringify(combined));
          } else {
            setNotifications(localNotifs);
          }
        }
      } catch {
        if (isMounted) setNotifications(localNotifs);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadNotifications();

    if (user) {
      // Supabase Realtime Subscription
      const channel = supabase
        .channel("public:notifications")
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "notifications",
            filter: `user_id=eq.${user.id}`,
          },
          (payload) => {
            if (isMounted) {
              const newRecord = payload.new;
              const newNotif: NotificationItem = {
                id: newRecord.id,
                userId: newRecord.user_id,
                type: newRecord.type as NotificationType,
                title: newRecord.title,
                message: newRecord.message,
                iconName: newRecord.icon_name,
                color: newRecord.color,
                href: newRecord.href,
                metadata: newRecord.metadata,
                isRead: newRecord.is_read,
                createdAt: newRecord.created_at,
              };

              setNotifications((prev) => {
                const updated = [newNotif, ...prev];
                try {
                  localStorage.setItem(`notarispro_notifications_${user.id}`, JSON.stringify(updated));
                } catch {}
                return updated;
              });

              // Show toast
              toast(newNotif.title, {
                description: newNotif.message,
                action: newNotif.href
                  ? {
                      label: "Lihat",
                      onClick: () => {
                        window.location.href = newNotif.href!;
                      },
                    }
                  : undefined,
              });
            }
          }
        )
        .subscribe();

      return () => {
        isMounted = false;
        supabase.removeChannel(channel);
      };
    }

    return () => {
      isMounted = false;
    };
  }, [user, supabase]);

  const markAsRead = useCallback(async (id: string) => {
    setNotifications((prev) => {
      const updated = prev.map((n) => (n.id === id ? { ...n, isRead: true } : n));
      if (user) {
        try {
          localStorage.setItem(`notarispro_notifications_${user.id}`, JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
    await markNotificationReadInDB(id);
  }, [user]);

  const markAllAsRead = useCallback(async () => {
    if (!user) return;
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, isRead: true }));
      try {
        localStorage.setItem(`notarispro_notifications_${user.id}`, JSON.stringify(updated));
      } catch {}
      return updated;
    });
    await markAllNotificationsReadInDB(user.id);
    toast.success("Semua notifikasi ditandai sudah dibaca");
  }, [user]);

  const deleteNotification = useCallback(async (id: string) => {
    setNotifications((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      if (user) {
        try {
          localStorage.setItem(`notarispro_notifications_${user.id}`, JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
    await deleteNotificationFromDB(id);
  }, [user]);

  const createNotification = useCallback(
    async (notif: {
      userId: string;
      type: NotificationType;
      title: string;
      message: string;
      iconName?: string;
      color?: string;
      href?: string;
      metadata?: Record<string, any>;
    }) => {
      const newNotifItem: NotificationItem = {
        id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        userId: notif.userId,
        type: notif.type,
        title: notif.title,
        message: notif.message,
        iconName: notif.iconName || "bell",
        color: notif.color || "blue",
        href: notif.href,
        metadata: notif.metadata || {},
        isRead: false,
        createdAt: new Date().toISOString(),
      };

      // Persist to target user's local storage
      try {
        const targetKey = `notarispro_notifications_${notif.userId}`;
        const existingStr = localStorage.getItem(targetKey);
        const existing = existingStr ? JSON.parse(existingStr) : [];
        const updated = [newNotifItem, ...existing];
        localStorage.setItem(targetKey, JSON.stringify(updated));
      } catch (e) {
        console.warn("Save local notification error:", e);
      }

      // If current active user is the recipient, update state immediately
      if (user && user.id === notif.userId) {
        setNotifications((prev) => [newNotifItem, ...prev]);
      }

      await insertNotificationToDB(notif).catch(() => {});
    },
    [user]
  );

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        isLoading,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        createNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
}
