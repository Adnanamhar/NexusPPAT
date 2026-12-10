"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { AppLayout } from "@/components/layout/app-layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { FeatureGuide } from "@/components/ui/feature-guide";
import { MODULE_GUIDES } from "@/lib/guides";
import { useDocuments } from "@/contexts/document-context";
import { useAuth } from "@/contexts/auth-context";
import { formatCurrencyIDR } from "@/lib/cn";
import { generateOfficialLegalText, getFieldMeta } from "@/lib/service-templates";
import {
  ArrowLeft,
  XCircle,
  User,
  Users,
  Building,
  CheckCircle2,
  AlertCircle,
  Search,
  FileText,
  Printer,
  Download,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import confetti from "canvas-confetti";

export default function DocumentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getDocumentById, updateChecklist, updateInternalNotes, rejectDocument } = useDocuments();
  const { role } = useAuth();

  const docId = params.id as string;
  const doc = getDocumentById(docId) || getDocumentById("doc-1");

  const [internalNotes, setInternalNotes] = useState(doc?.internalNotes || "");
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [zoomTitle, setZoomTitle] = useState<string>("");
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [draftModalOpen, setDraftModalOpen] = useState(false);
  const [kswpValidating, setKswpValidating] = useState(false);

  if (!doc) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-slate-500 dark:text-slate-400">Dokumen tidak ditemukan.</p>
          <Link href="/files" className="text-blue-600 dark:text-blue-400 mt-2 inline-block font-semibold">
            Kembali ke Daftar Berkas
          </Link>
        </div>
      </AppLayout>
    );
  }

  const verifiedChecklistCount = doc.checklist.filter((c) => c.status === "verified").length;

  const handleSaveNotes = () => {
    updateInternalNotes(doc.id, internalNotes);
  };

  const handleKswpValidation = () => {
    setKswpValidating(true);
    setTimeout(() => {
      setKswpValidating(false);
      updateChecklist(doc.id, "chk-3", "verified");
      toast.success("Validasi KSWP Ditjen Pajak Berhasil!", {
        description: "Status Wajib Pajak Penjual: VALID & Patuh Pajak.",
      });
    }, 1200);
  };

  const handleGenerateDraft = () => {
    if (role === "klien") {
      toast.info("Pratinjau naskah akta resmi dibuka dalam mode baca.");
    }
    setDraftModalOpen(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.5 },
    });
  };

  const handleConfirmReject = () => {
    if (!rejectReason) {
      toast.error("Mohon isi alasan penolakan");
      return;
    }
    rejectDocument(doc.id, rejectReason);
    setRejectModalOpen(false);
    router.push("/files");
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in pb-16">
        {/* Module Guide */}
        <FeatureGuide guide={MODULE_GUIDES.filesDetail} />

        {/* TOP HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-200/90 dark:border-slate-800/80 pt-2">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href="/files"
                className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali ke Berkas</span>
              </Link>
              <span className="text-[11px] font-mono text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-500/40 px-2.5 py-0.5 rounded-md font-bold">
                {doc.refNumber}
              </span>
              <span className="text-[11px] text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-md font-medium">
                {doc.statusLabel || "Verifikasi & Draft"}
              </span>
            </div>

            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {doc.title}
            </h1>
            <p className="text-xs lg:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {doc.docTypeLabel || "Layanan Notaris & PPAT"} • Periksa keabsahan data para pihak, validasi berkas fisik, dan terbitkan naskah akta otentik resmi.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 self-start lg:self-auto">
            {role !== "klien" && (
              <Button
                variant="outline"
                onClick={() => setRejectModalOpen(true)}
                className="text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 px-4 py-2.5 text-xs font-semibold"
              >
                <XCircle className="w-4 h-4 mr-1.5" />
                <span>Tolak Berkas</span>
              </Button>
            )}

            <Button
              variant="primary"
              onClick={handleGenerateDraft}
              className="px-5 py-2.5 text-xs font-semibold shadow-md shadow-blue-600/25"
            >
              <FileText className="w-4 h-4 mr-1.5" />
              <span>{role === "notaris" ? "Generate Draft Akta Resmi" : "Pratinjau Draft Akta"}</span>
            </Button>
          </div>
        </div>

        {/* 2-COLUMN MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: Data Penjual, Data Pembeli, Objek Jual Beli */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. DATA PENJUAL (SELLER) CARD */}
            <Card className="p-6 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                  <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>DATA PENJUAL (PIHAK PERTAMA)</span>
                </div>
                <Badge variant="verified-ai">Verified AI</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                      NAMA LENGKAP (SESUAI KTP)
                    </label>
                    <div className="bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] px-4 py-3 rounded-xl flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {doc.seller.fullName}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                      NIK
                    </label>
                    <div className="bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] px-4 py-3 rounded-xl">
                      <span className="text-sm font-mono text-slate-800 dark:text-slate-200 font-semibold">
                        {doc.seller.nik}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                      ALAMAT
                    </label>
                    <div className="bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] px-4 py-3 rounded-xl">
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {doc.seller.registeredAddress}
                      </p>
                    </div>
                  </div>
                </div>

                {/* KTP Document Preview */}
                <div className="md:col-span-5 space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    DOKUMEN KTP
                  </label>
                  <div
                    onClick={() => {
                      setZoomImage(doc.seller.ktpUrl || "");
                      setZoomTitle(`KTP Penjual: ${doc.seller.fullName}`);
                    }}
                    className="group relative rounded-xl overflow-hidden border border-slate-200 dark:border-[#1b2f54] bg-slate-100 dark:bg-[#070e1c] aspect-[4/3] flex items-center justify-center cursor-pointer hover:border-blue-500 transition-all shadow-inner"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={doc.seller.ktpUrl || "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80"}
                      alt="KTP Penjual"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                      <div className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-900/80 border border-white/20 flex items-center justify-center text-slate-900 dark:text-white shadow-lg group-hover:scale-110 transition-transform">
                        <Search className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* 2. DATA PEMBELI (BUYER) CARD */}
            <Card className="p-6 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                  <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>DATA PEMBELI (PIHAK KEDUA)</span>
                </div>
                <Badge variant="pending-review">Review Manual</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                      NAMA LENGKAP (SESUAI KTP)
                    </label>
                    <div className="bg-slate-50 dark:bg-[#080e1c] border border-amber-300 dark:border-amber-500/30 px-4 py-3 rounded-xl flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {doc.buyer.fullName}
                      </span>
                      <AlertCircle className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                      NIK
                    </label>
                    <div className="bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] px-4 py-3 rounded-xl">
                      <span className="text-sm font-mono text-slate-800 dark:text-slate-200 font-semibold">
                        {doc.buyer.nik}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                      ALAMAT
                    </label>
                    <div className="bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] px-4 py-3 rounded-xl">
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {doc.buyer.registeredAddress}
                      </p>
                    </div>
                  </div>
                </div>

                {/* KTP Document Preview */}
                <div className="md:col-span-5 space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    DOKUMEN KTP
                  </label>
                  <div
                    onClick={() => {
                      setZoomImage(doc.buyer.ktpUrl || "");
                      setZoomTitle(`KTP Pembeli: ${doc.buyer.fullName}`);
                    }}
                    className="group relative rounded-xl overflow-hidden border border-slate-200 dark:border-[#1b2f54] bg-slate-100 dark:bg-[#070e1c] aspect-[4/3] flex items-center justify-center cursor-pointer hover:border-amber-500 transition-all shadow-inner"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={doc.buyer.ktpUrl || "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80"}
                      alt="KTP Pembeli"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                      <div className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-900/80 border border-white/20 flex items-center justify-center text-slate-900 dark:text-white shadow-lg group-hover:scale-110 transition-transform">
                        <Search className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* 3. OBJEK JUAL BELI (PROPERTI) CARD */}
            <Card className="p-6 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-5">
                <Building className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>OBJEK JUAL BELI (PROPERTI)</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-[#182746] text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <th className="py-2.5 pb-3">ATRIBUT</th>
                      <th className="py-2.5 pb-3">NILAI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#152442] text-xs">
                    <tr>
                      <td className="py-3 text-slate-500 dark:text-slate-400 font-medium">Jenis Hak</td>
                      <td className="py-3 text-slate-900 dark:text-slate-200 font-bold">{doc.property.certificateNumber}</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 dark:text-slate-400 font-medium">Luas Tanah</td>
                      <td className="py-3 text-slate-900 dark:text-slate-200 font-semibold">{doc.property.landArea} M²</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 dark:text-slate-400 font-medium">Letak Tanah</td>
                      <td className="py-3 text-slate-900 dark:text-slate-200 font-semibold">{doc.property.location}</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 dark:text-slate-400 font-medium">Harga Transaksi</td>
                      <td className="py-3 text-blue-600 dark:text-blue-400 font-bold text-sm">
                        {formatCurrencyIDR(doc.property.transactionPrice)},-
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>

            {/* 4. DATA KHUSUS STATUTER LAYANAN */}
            {doc.customFields && Object.keys(doc.customFields).length > 0 && (
              <Card className="p-6 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                    <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>RINCIAN DATA & KLAUSUL STATUTER LAYANAN</span>
                  </div>
                  <Badge variant="verified-ai">Data Statuter</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {Object.entries(doc.customFields).map(([key, value]) => {
                    if (!value || typeof value === "object") return null;
                    const meta = getFieldMeta(key);
                    return (
                      <div
                        key={key}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-[#080e1c] border border-slate-200/80 dark:border-slate-800/80 space-y-1"
                      >
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                          {meta.label}
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100 break-words block">
                          {meta.type === "currency" && typeof value === "number"
                            ? formatCurrencyIDR(value)
                            : String(value)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </Card>
            )}
          </div>

          {/* RIGHT COLUMN: Status Alur Kerja, Ceklis Dokumen, Catatan Internal */}
          <div className="lg:col-span-4 space-y-6">
            {/* 1. STATUS ALUR KERJA STATUTER */}
            <Card className="p-6 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-5">
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                  STATUS ALUR KERJA STATUTER
                </h3>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded">
                  {doc.workflow?.length || 6} Tahapan
                </span>
              </div>

              <div className="space-y-6 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 dark:before:bg-slate-800">
                {(doc.workflow || []).map((step, idx) => {
                  const isDone = step.status === "completed";
                  const isInProgress = step.status === "in_progress";
                  return (
                    <div
                      key={step.id || idx}
                      className={`relative ${!isDone && !isInProgress ? "opacity-60" : ""}`}
                    >
                      <div
                        className={`absolute -left-6 top-0.5 w-4 h-4 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-[#0b1322] ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : isInProgress
                            ? "border-2 border-blue-600 dark:border-blue-400 bg-white dark:bg-[#0b1322]"
                            : "border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0b1322]"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : isInProgress ? (
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                        ) : null}
                      </div>
                      <h4
                        className={`text-xs font-bold ${
                          isDone
                            ? "text-slate-900 dark:text-slate-200"
                            : isInProgress
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {step.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* 2. CEKLIS DOKUMEN RESMI STATUTER */}
            <Card className="p-6 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-4">
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                  CEKLIS DOKUMEN RESMI
                </h3>
                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                  {verifiedChecklistCount}/{(doc.checklist || []).length} Terverifikasi
                </span>
              </div>

              <div className="space-y-3">
                {(doc.checklist || []).map((item) => {
                  const isVerified = item.status === "verified";
                  const isAction = item.status === "action_needed" || Boolean(item.actionLabel);
                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border flex items-start gap-3 transition-colors ${
                        isVerified
                          ? "bg-slate-50 dark:bg-[#080e1c] border-slate-200 dark:border-blue-500/20"
                          : isAction
                          ? "bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-500/40"
                          : "bg-slate-50 dark:bg-[#080e1c] border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isVerified
                            ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                            : isAction
                            ? "border-2 border-blue-600 dark:border-blue-400 text-blue-600"
                            : "border-2 border-slate-300 dark:border-slate-700 text-slate-400"
                        }`}
                      >
                        {isVerified ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : isAction ? (
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                        ) : null}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <h5 className="text-xs font-bold text-slate-900 dark:text-slate-200">
                            {item.title}
                          </h5>
                          {isVerified && (
                            <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded">
                              Terverifikasi
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.description}
                        </p>

                        {!isVerified && (role === "notaris" || role === "admin") && (
                          <button
                            type="button"
                            onClick={() => {
                              if (item.actionType === "kswp") {
                                handleKswpValidation();
                              } else {
                                updateChecklist(doc.id, item.id, "verified");
                                toast.success(`Dokumen "${item.title}" diverifikasi sah.`);
                              }
                            }}
                            disabled={kswpValidating}
                            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline mt-1.5 flex items-center gap-1 cursor-pointer"
                          >
                            <span>{item.actionLabel || "Verifikasi Sah Sekarang →"}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* 3. CATATAN INTERNAL */}
            <Card className="p-6 rounded-2xl shadow-sm">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-4">
                CATATAN INTERNAL KANTOR
              </h3>

              <div className="space-y-3">
                <Textarea
                  placeholder="Tambahkan catatan untuk asisten atau draft..."
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  rows={4}
                />

                <div className="flex justify-end">
                  <button
                    onClick={handleSaveNotes}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline transition-colors cursor-pointer"
                  >
                    Simpan Catatan
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* MODALS */}

      {/* 1. Zoom Document Modal */}
      <Modal
        isOpen={!!zoomImage}
        onClose={() => setZoomImage(null)}
        title={zoomTitle}
        description="Pemeriksaan dokumen identitas resolusi tinggi"
        maxWidth="2xl"
      >
        <div className="space-y-4">
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900 max-h-[70vh] flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {zoomImage && (
              <img
                src={zoomImage}
                alt="Document Zoom"
                className="max-h-[65vh] w-auto object-contain"
              />
            )}
          </div>
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setZoomImage(null)}>
              Tutup Preview
            </Button>
          </div>
        </div>
      </Modal>

      {/* 2. Reject Submission Modal */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Tolak Pengajuan Dokumen"
        description="Berikan keterangan alasan penolakan agar pemohon dapat melengkapi perbaikan."
        maxWidth="md"
      >
        <div className="space-y-4 pt-2">
          <Textarea
            label="ALASAN PENOLAKAN"
            placeholder="Contoh: KTP Pembeli buram, mohon upload ulang foto asli tanpa pantulan cahaya."
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            rows={3}
            required
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" onClick={() => setRejectModalOpen(false)}>
              Batal
            </Button>
            <Button variant="danger" onClick={handleConfirmReject}>
              Konfirmasi Tolak
            </Button>
          </div>
        </div>
      </Modal>

      {/* 3. Draft Akta Official Preview Modal */}
      <Modal
        isOpen={draftModalOpen}
        onClose={() => setDraftModalOpen(false)}
        title={`Naskah Draft Resmi: ${doc.title}`}
        description={`Nomor Registrasi: ${doc.refNumber} | PPAT: Dr. Hendrawan Kartasasmita, S.H., M.Kn.`}
        maxWidth="4xl"
      >
        <div className="space-y-6">
          {/* Simulated Official Legal Document View */}
          <div className="bg-white text-slate-900 p-6 md:p-8 rounded-xl shadow-md font-mono text-xs leading-relaxed border border-slate-300 max-h-[60vh] overflow-y-auto select-text space-y-4">
            {/* Header */}
            <div className="text-center border-b-2 border-slate-900 pb-3 space-y-1 font-sans">
              <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500">
                REPUBLIK INDONESIA • SALINAN RESMI AKTA OTENTIK
              </span>
              <h2 className="text-sm md:text-base font-extrabold tracking-wider uppercase text-slate-900">
                {doc.title}
              </h2>
              <p className="font-mono text-xs font-bold text-blue-900">
                Nomor: {doc.refNumber}/NOT-PPAT/2026
              </p>
            </div>

            <pre className="font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap bg-slate-50/80 p-5 rounded-xl border border-slate-200 font-sans">
              {doc.generatedLegalText ||
                generateOfficialLegalText(doc.docType as any, doc.refNumber, doc.customFields || {})}
            </pre>
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Naskah tervalidasi BSrE & siap diekspor ke PDF</span>
            </span>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  window.print();
                }}
              >
                <Printer className="w-4 h-4 mr-1.5" />
                <span>Cetak Akta</span>
              </Button>

              <Button
                variant="glow"
                onClick={() => {
                  toast.success("File PDF Akta Jual Beli berhasil diunduh!");
                  setDraftModalOpen(false);
                }}
              >
                <Download className="w-4 h-4 mr-1.5" />
                <span>Unduh Salinan PDF</span>
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
