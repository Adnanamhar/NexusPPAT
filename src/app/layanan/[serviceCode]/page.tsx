"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppLayout } from "@/components/layout/app-layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  NOTARY_SERVICES,
  autoFillServiceForm,
  getServiceWorkflow,
  getServiceChecklist,
  getFieldMeta,
  generateOfficialLegalText,
  FieldMeta,
} from "@/lib/service-templates";
import { useClientData } from "@/contexts/client-data-context";
import { useDocuments } from "@/contexts/document-context";
import { useAuth } from "@/contexts/auth-context";
import { formatCurrencyIDR } from "@/lib/cn";
import { ServiceCode } from "@/types";
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileText,
  Layers,
  ShieldCheck,
  Calculator,
  User,
  Users,
  Building,
  Scale,
  Calendar,
  HelpCircle,
  Info,
  Clock,
  ArrowRight,
} from "lucide-react";
import confetti from "canvas-confetti";
import { toast } from "sonner";

export default function ServiceRequestFormPage() {
  const params = useParams();
  const router = useRouter();
  const serviceCode = (params.serviceCode as ServiceCode) || "akta_jual_beli";

  const { clientData, createServiceRequest } = useClientData();
  const { createDocument } = useDocuments();
  const { user } = useAuth();

  const serviceInfo =
    NOTARY_SERVICES.find((s) => s.code === serviceCode) || NOTARY_SERVICES[0];

  const [activeTab, setActiveTab] = useState<"form" | "workflow" | "checklist">("form");
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [isAutoFilled, setIsAutoFilled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load initial data from persistent client profile
  useEffect(() => {
    const filled = autoFillServiceForm(serviceCode, clientData);
    setFormData(filled);
    setIsAutoFilled(Object.keys(filled).length > 0);
  }, [serviceCode, clientData]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDemoAutofill = () => {
    const filled = autoFillServiceForm(serviceCode, clientData);
    setFormData(filled);
    setIsAutoFilled(true);
    toast.success("Data Statuter Nyata Berhasil Diisi!", {
      description: "Seluruh bidang formulir telah terisi data uji nyata sesuai ketentuan hukum.",
    });
  };

  // Group fields by section for this service
  const groupedFields = useMemo(() => {
    const sections: Record<string, FieldMeta[]> = {
      pihak1: [],
      pihak2: [],
      objek: [],
      klausul: [],
      keuangan: [],
    };

    (serviceInfo.requiredFields || []).forEach((fieldKey) => {
      const meta = getFieldMeta(fieldKey);
      if (sections[meta.section]) {
        sections[meta.section].push(meta);
      } else {
        sections.objek.push(meta);
      }
    });

    return sections;
  }, [serviceInfo]);

  // Workflow steps and statutory checklist
  const workflowSteps = useMemo(() => getServiceWorkflow(serviceCode), [serviceCode]);
  const statutoryChecklist = useMemo(() => getServiceChecklist(serviceCode), [serviceCode]);

  // Tax calculation for real estate / financial transactions
  const transactionPriceNum = Number(
    (formData.transactionPrice || formData.creditPrincipalAmount || formData.authorizedCapital || 0)
      .toString()
      .replace(/\D/g, "")
  );

  const taxEstimates = useMemo(() => {
    if (!transactionPriceNum || transactionPriceNum <= 0) return null;

    const pphFinal = Math.round(transactionPriceNum * 0.025); // PPh Final 2.5% Penjual
    const npoptkp = 80000000; // NPOPTKP DKI/Umum Rp 80.000.000
    const bphtb = Math.round(Math.max(0, (transactionPriceNum - npoptkp) * 0.05)); // BPHTB 5% Pembeli
    const pnbpBpn = Math.round(transactionPriceNum / 1000 + 50000); // PNBP BPN 1 per mil + Rp 50.000
    const totalTax = pphFinal + bphtb + pnbpBpn;

    return {
      transactionPrice: transactionPriceNum,
      pphFinal,
      bphtb,
      pnbpBpn,
      totalTax,
    };
  }, [transactionPriceNum]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Create client service request
      const createdReq = await createServiceRequest(
        serviceInfo.code,
        serviceInfo.title,
        serviceInfo.category,
        formData
      );

      // 2. Formulate authentic deed text
      const officialLegalText = generateOfficialLegalText(
        serviceInfo.code,
        createdReq.refNumber,
        formData
      );

      // 3. Create official document in dashboard
      try {
        await createDocument({
          refNumber: createdReq.refNumber,
          title: `Permohonan: ${serviceInfo.title}`,
          clientUserId: user?.id || clientData?.userId || "client-user",
          docType: serviceInfo.code,
          docTypeLabel: serviceInfo.title,
          status: "draft_review",
          statusLabel: "Menunggu Penelaahan Notaris",
          seller: {
            fullName:
              formData.sellerName ||
              formData.grantorName ||
              formData.party1Name ||
              formData.husbandName ||
              formData.founder1Name ||
              formData.lessorName ||
              formData.testatorName ||
              formData.applicantName ||
              formData.principalName ||
              formData.fullName ||
              clientData?.fullName ||
              "",
            nik:
              formData.sellerNik ||
              formData.grantorNik ||
              formData.party1Nik ||
              formData.husbandNik ||
              formData.founder1Nik ||
              formData.lessorNik ||
              formData.testatorNik ||
              formData.applicantNik ||
              formData.principalNik ||
              formData.nik ||
              clientData?.nik ||
              "",
            registeredAddress:
              formData.sellerAddress ||
              formData.grantorAddress ||
              formData.party1Address ||
              formData.husbandAddress ||
              formData.lessorAddress ||
              formData.testatorAddress ||
              formData.applicantAddress ||
              formData.principalAddress ||
              formData.address ||
              clientData?.registeredAddress ||
              "",
            phone:
              formData.sellerPhone ||
              formData.grantorPhone ||
              formData.party1Phone ||
              formData.lessorPhone ||
              formData.applicantPhone ||
              formData.principalPhone ||
              formData.phone ||
              clientData?.phone ||
              "",
            email: formData.sellerEmail || formData.email || clientData?.email || "",
            npwp: formData.sellerNpwp || formData.grantorNpwp || formData.npwp || clientData?.npwp || "",
            verificationStatus: "pending",
          },
          buyer: {
            fullName:
              formData.buyerName ||
              formData.recipientName ||
              formData.party2Name ||
              formData.wifeName ||
              formData.founder2Name ||
              formData.lesseeName ||
              formData.attorneyName ||
              formData.executorName ||
              formData.debtorName ||
              "",
            nik:
              formData.buyerNik ||
              formData.recipientNik ||
              formData.party2Nik ||
              formData.wifeNik ||
              formData.founder2Nik ||
              formData.lesseeNik ||
              formData.attorneyNik ||
              formData.executorNik ||
              formData.debtorNik ||
              "",
            registeredAddress:
              formData.buyerAddress ||
              formData.recipientAddress ||
              formData.party2Address ||
              formData.wifeAddress ||
              formData.lesseeAddress ||
              formData.attorneyAddress ||
              formData.debtorAddress ||
              "",
            phone:
              formData.buyerPhone ||
              formData.party2Phone ||
              formData.lesseePhone ||
              formData.attorneyPhone ||
              formData.debtorPhone ||
              "",
            npwp: formData.buyerNpwp || "",
            verificationStatus: "pending",
          },
          property: {
            certificateType: formData.certificateType || formData.party1CertType || "Hak Milik (SHM)",
            certificateNumber:
              formData.certificateNumber ||
              formData.party1CertNumber ||
              formData.companyAhkNumber ||
              "",
            nib: formData.nib || "",
            landArea: Number(formData.landArea || formData.party1LandArea || 0),
            buildingArea: Number(formData.buildingArea || 0),
            location:
              formData.location ||
              formData.party1Location ||
              formData.leasedObjectAddress ||
              formData.companyAddress ||
              "",
            city: formData.city || formData.companyCity || "Jakarta Selatan",
            province: formData.province || "DKI Jakarta",
            transactionPrice:
              taxEstimates?.transactionPrice ||
              Number(formData.transactionPrice || formData.authorizedCapital || 0),
          },
          agreement: {
            agreementDate: formData.agreementDate || new Date().toISOString().split("T")[0],
            paymentMethod: formData.paymentMethod || "Escrow / Rekening Penampung Notaris",
            downPayment: Number(formData.downPayment || 0),
            bankName: formData.bankEscrow || formData.creditorBankName || "",
            specialClauses:
              formData.specialClauses ||
              formData.authorizedAction ||
              formData.grantReasonClause ||
              formData.purposeDescription ||
              "",
          },
          customFields: formData,
          generatedLegalText: officialLegalText,
          checklist: statutoryChecklist,
          workflow: workflowSteps,
        });
      } catch (docErr) {
        console.warn("createDocument warning:", docErr);
      }

      // Visual celebration
      try {
        if (typeof confetti === "function") {
          confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
        } else if (confetti && typeof (confetti as any).default === "function") {
          (confetti as any).default({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
        }
      } catch (e) {
        console.warn("Confetti error:", e);
      }

      toast.success("Permohonan Berhasil Diajukan!", {
        description: `Nomor Berkas: ${createdReq.refNumber}. Berkas kini diteruskan ke Kantor Notaris/PPAT untuk verifikasi berkas awal.`,
      });

      router.push("/layanan");
    } catch (err) {
      console.error("Submit Error:", err);
      toast.error("Gagal mengirim pengajuan layanan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-20">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => router.push("/layanan")}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog Layanan</span>
          </button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDemoAutofill}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/40"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
            <span>Isi Otomatis Contoh Data Nyata</span>
          </Button>
        </div>

        {/* Hero Card with Statutory Reference */}
        <Card className="p-6 md:p-8 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl relative overflow-hidden shadow-2xl border-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 bg-white/10 px-3 py-1 rounded-full border border-white/20">
                {serviceInfo.categoryLabel}
              </span>
              <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-400/30 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Est: {serviceInfo.estimatedDays}
              </span>
              <span className="text-[10px] font-mono font-bold text-amber-200 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30">
                Resmi Statuter RI
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              {serviceInfo.title}
            </h1>
            <p className="text-xs md:text-sm text-blue-100/90 leading-relaxed max-w-3xl">
              {serviceInfo.description}
            </p>
          </div>
        </Card>

        {/* Mode & Tab Switcher */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c152a] p-1.5 rounded-2xl shadow-sm gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("form")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "form"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Formulir Pengajuan Statuter</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("workflow")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "workflow"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Alur Proses Nyata (6 Tahapan)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("checklist")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "checklist"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Persyaratan Berkas Resmi ({statutoryChecklist.length})</span>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: FORMULIR PENGAJUAN STATUTER */}
        {/* ========================================================================= */}
        {activeTab === "form" && (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Auto-Fill Banner Alert */}
            {isAutoFilled && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-between gap-3 text-xs text-emerald-800 dark:text-emerald-300">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    <strong>Data Otomatis Terisi!</strong> Formulir telah diisi data identitas dan data statuter yang terverifikasi. Anda dapat meninjau atau menyesuaikan setiap bidang di bawah ini.
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/60 font-bold px-2 py-0.5 rounded text-emerald-800 dark:text-emerald-200 shrink-0">
                  Data Siap Ajukan
                </span>
              </div>
            )}

            <Card className="p-6 md:p-8 space-y-8 shadow-xl">
              {/* SECTION 1: DATA PIHAK PERTAMA / PEMOHON */}
              {groupedFields.pihak1.length > 0 && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                      <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>1. DATA PIHAK PERTAMA (PEMOHON / PEMBERI HAK / PENDIRI 1)</span>
                    </div>
                    <Badge variant="outline">Kewarganegaraan Indonesia</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {groupedFields.pihak1.map((field) => (
                      <div
                        key={field.key}
                        className={field.type === "textarea" ? "md:col-span-2 space-y-1.5" : "space-y-1.5"}
                      >
                        {field.type === "textarea" ? (
                          <Textarea
                            label={field.label.toUpperCase()}
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                            rows={2}
                          />
                        ) : field.type === "select" ? (
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </label>
                            <select
                              value={formData[field.key] || (field.options ? field.options[0] : "")}
                              onChange={(e) => handleChange(field.key, e.target.value)}
                              className="w-full bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                              required={field.required}
                            >
                              {(field.options || []).map((opt) => (
                                <option key={opt} value={opt} className="bg-white dark:bg-[#0c152a] text-slate-900 dark:text-slate-100">
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <Input
                            label={field.label.toUpperCase()}
                            type={field.type === "number" ? "number" : "text"}
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                          />
                        )}
                        {field.helpText && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                            * {field.helpText}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 2: DATA PIHAK KEDUA (JIKA ADA) */}
              {groupedFields.pihak2.length > 0 && (
                <div className="space-y-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                      <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>2. DATA PIHAK KEDUA (PENERIMA HAK / PEMBELI / PENDIRI 2 / PENYEWA)</span>
                    </div>
                    <Badge variant="outline">Verifikasi NIK</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {groupedFields.pihak2.map((field) => (
                      <div
                        key={field.key}
                        className={field.type === "textarea" ? "md:col-span-2 space-y-1.5" : "space-y-1.5"}
                      >
                        {field.type === "textarea" ? (
                          <Textarea
                            label={field.label.toUpperCase()}
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                            rows={2}
                          />
                        ) : field.type === "select" ? (
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </label>
                            <select
                              value={formData[field.key] || (field.options ? field.options[0] : "")}
                              onChange={(e) => handleChange(field.key, e.target.value)}
                              className="w-full bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                              required={field.required}
                            >
                              {(field.options || []).map((opt) => (
                                <option key={opt} value={opt} className="bg-white dark:bg-[#0c152a] text-slate-900 dark:text-slate-100">
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <Input
                            label={field.label.toUpperCase()}
                            type={field.type === "number" ? "number" : "text"}
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                          />
                        )}
                        {field.helpText && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                            * {field.helpText}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 3: OBJEK HAK / PERSEROAN / SPESIFIKASI */}
              {groupedFields.objek.length > 0 && (
                <div className="space-y-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                      <Building className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>3. RINCIAN OBJEK HAK, PERSEROAN ATAU SPESIFIKASI LAYANAN</span>
                    </div>
                    <Badge variant="outline">Kesesuaian Yuridis</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {groupedFields.objek.map((field) => (
                      <div
                        key={field.key}
                        className={field.type === "textarea" ? "md:col-span-2 space-y-1.5" : "space-y-1.5"}
                      >
                        {field.type === "textarea" ? (
                          <Textarea
                            label={field.label.toUpperCase()}
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                            rows={2}
                          />
                        ) : field.type === "select" ? (
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </label>
                            <select
                              value={formData[field.key] || (field.options ? field.options[0] : "")}
                              onChange={(e) => handleChange(field.key, e.target.value)}
                              className="w-full bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                              required={field.required}
                            >
                              {(field.options || []).map((opt) => (
                                <option key={opt} value={opt} className="bg-white dark:bg-[#0c152a] text-slate-900 dark:text-slate-100">
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <Input
                            label={field.label.toUpperCase()}
                            type={field.type === "number" ? "number" : "text"}
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                          />
                        )}
                        {field.helpText && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                            * {field.helpText}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 4: KLAUSUL PERJANJIAN & KETENTUAN HUKUM */}
              {groupedFields.klausul.length > 0 && (
                <div className="space-y-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                      <Scale className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>4. KLAUSUL HUKUM, PERJANJIAN & KETENTUAN KHUSUS</span>
                    </div>
                    <Badge variant="outline">Klausul Statuter</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {groupedFields.klausul.map((field) => (
                      <div
                        key={field.key}
                        className={field.type === "textarea" ? "md:col-span-2 space-y-1.5" : "space-y-1.5"}
                      >
                        {field.type === "textarea" ? (
                          <Textarea
                            label={field.label.toUpperCase()}
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                            rows={2}
                          />
                        ) : field.type === "select" ? (
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </label>
                            <select
                              value={formData[field.key] || (field.options ? field.options[0] : "")}
                              onChange={(e) => handleChange(field.key, e.target.value)}
                              className="w-full bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                              required={field.required}
                            >
                              {(field.options || []).map((opt) => (
                                <option key={opt} value={opt} className="bg-white dark:bg-[#0c152a] text-slate-900 dark:text-slate-100">
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : field.type === "date" ? (
                          <Input
                            label={field.label.toUpperCase()}
                            type="date"
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                          />
                        ) : (
                          <Input
                            label={field.label.toUpperCase()}
                            type="text"
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                          />
                        )}
                        {field.helpText && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                            * {field.helpText}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 5: KEUANGAN, MODAL & KALKULATOR PAJAK */}
              {groupedFields.keuangan.length > 0 && (
                <div className="space-y-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                      <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>5. NILAI TRANSAKSI, MODAL & KETENTUAN KEUANGAN</span>
                    </div>
                    <Badge variant="outline">Kepatuhan Fiskal</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {groupedFields.keuangan.map((field) => (
                      <div
                        key={field.key}
                        className={field.type === "textarea" ? "md:col-span-2 space-y-1.5" : "space-y-1.5"}
                      >
                        {field.type === "currency" ? (
                          <Input
                            label={field.label.toUpperCase()}
                            type="text"
                            placeholder={field.placeholder}
                            value={
                              formData[field.key]
                                ? formData[field.key]
                                    .toString()
                                    .replace(/\D/g, "")
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
                                : ""
                            }
                            onChange={(e) =>
                              handleChange(field.key, e.target.value.replace(/\D/g, ""))
                            }
                            required={field.required}
                          />
                        ) : field.type === "select" ? (
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </label>
                            <select
                              value={formData[field.key] || (field.options ? field.options[0] : "")}
                              onChange={(e) => handleChange(field.key, e.target.value)}
                              className="w-full bg-slate-50 dark:bg-[#080e1c] border border-slate-200 dark:border-[#162747] rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                              required={field.required}
                            >
                              {(field.options || []).map((opt) => (
                                <option key={opt} value={opt} className="bg-white dark:bg-[#0c152a] text-slate-900 dark:text-slate-100">
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <Input
                            label={field.label.toUpperCase()}
                            type="text"
                            placeholder={field.placeholder}
                            value={formData[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            required={field.required}
                          />
                        )}
                        {field.helpText && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                            * {field.helpText}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* LIVE STATUTORY TAX BREAKDOWN WIDGET */}
                  {taxEstimates && (
                    <div className="mt-4 p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-500/30 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          <h4 className="text-xs font-bold text-blue-900 dark:text-blue-200 uppercase tracking-wider">
                            Estimasi Resmi Kewajiban Pajak & PNBP Negara
                          </h4>
                        </div>
                        <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/60 px-2 py-0.5 rounded">
                          Simulasi Statuter
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div className="p-3 rounded-xl bg-white dark:bg-[#0c152a] border border-blue-100 dark:border-blue-900/50">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                            PPh Final 2.5% (Penjual)
                          </span>
                          <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                            {formatCurrencyIDR(taxEstimates.pphFinal)}
                          </span>
                          <span className="text-[9px] text-slate-500">Pasal 4 ayat 2 UU PPh</span>
                        </div>

                        <div className="p-3 rounded-xl bg-white dark:bg-[#0c152a] border border-blue-100 dark:border-blue-900/50">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                            BPHTB 5% (Pembeli)
                          </span>
                          <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                            {formatCurrencyIDR(taxEstimates.bphtb)}
                          </span>
                          <span className="text-[9px] text-slate-500">UU HKPD (NPOPTKP 80jt)</span>
                        </div>

                        <div className="p-3 rounded-xl bg-white dark:bg-[#0c152a] border border-blue-100 dark:border-blue-900/50">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                            PNBP BPN Balik Nama
                          </span>
                          <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                            {formatCurrencyIDR(taxEstimates.pnbpBpn)}
                          </span>
                          <span className="text-[9px] text-slate-500">PP No. 128/2015 BPN</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Actions */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/layanan")}
                >
                  Batal
                </Button>

                <Button
                  type="submit"
                  variant="glow"
                  isLoading={isSubmitting}
                  className="px-8 font-bold shadow-blue-500/30"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  <span>Kirim & Simpan Pengajuan Statuter</span>
                </Button>
              </div>
            </Card>
          </form>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: ALUR PROSES NYATA (6 TAHAPAN STATUTER) */}
        {/* ========================================================================= */}
        {activeTab === "workflow" && (
          <div className="space-y-6 animate-fade-in">
            <Card className="p-6 md:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Alur Nyata Proses Statuter: {serviceInfo.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Tahapan resmi penanganan berkas sejak pendaftaran pertama hingga terbitnya akta otentik dan pelaporan instansi negara.
                  </p>
                </div>
                <Badge variant="verified-ai">6 Tahapan Resmi</Badge>
              </div>

              {/* 6-Stage Timeline Visualizer */}
              <div className="space-y-4">
                {workflowSteps.map((step, idx) => (
                  <div
                    key={step.id}
                    className="p-5 rounded-2xl bg-slate-50/80 dark:bg-[#080e1c] border border-slate-200/80 dark:border-slate-800 flex items-start gap-4 transition-all hover:border-blue-300 dark:hover:border-blue-600/40"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shrink-0 shadow-md shadow-blue-600/30">
                      {idx + 1}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {step.title}
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                          {step.status === "completed"
                            ? "Selesai di Awal"
                            : step.status === "in_progress"
                            ? "Sedang Berlangsung"
                            : "Menunggu Jadwal"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Legal Notice on Physical Execution */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 dark:text-amber-200 space-y-1">
                  <span className="font-bold block">
                    Kewajiban Statuter Penandatanganan Fisik (Pasal 16 ayat 1 huruf m UUJN & Pasal 21 PP 37/1998)
                  </span>
                  <p className="leading-relaxed text-amber-800/90 dark:text-amber-300/80">
                    Dalam hukum Indonesia, penandatanganan akta otentik Notaris/PPAT wajib dilakukan langsung secara fisik di hadapan Pejabat Notaris/PPAT serta dihadiri oleh minimal 2 (dua) orang saksi resmi kantor. Hal ini mutlak dipenuhi agar akta memiliki kekuatan pembuktian sempurna (volledig bewijskracht) dan tidak dapat dibatalkan demi hukum.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button variant="primary" onClick={() => setActiveTab("form")}>
                  <span>Lanjutkan Pengisian Formulir</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: PERSYARATAN BERKAS STATUTER */}
        {/* ========================================================================= */}
        {activeTab === "checklist" && (
          <div className="space-y-6 animate-fade-in">
            <Card className="p-6 md:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Daftar Persyaratan Dokumen Resmi Statuter
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Seluruh dokumen yang wajib disiapkan oleh pemohon untuk keperluan verifikasi kantor dan pendaftaran instansi pemerintah.
                  </p>
                </div>
                <Badge variant="verified-ai">Dokumen Sah</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {statutoryChecklist.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#080e1c] border border-slate-200/90 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {item.title}
                        </h4>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 shrink-0">
                        {item.actionType === "verify_physical"
                          ? "Fisik Asli"
                          : item.actionType === "kswp"
                          ? "Cek DJP / BPN"
                          : "Upload Digital"}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-500/30 flex items-center justify-between text-xs">
                <span className="text-blue-900 dark:text-blue-200">
                  Dokumen asli fisik (seperti Sertifikat Tanah Asli) diserahkan langsung saat pertemuan tatap muka di kantor Notaris/PPAT.
                </span>
                <Button variant="primary" size="sm" onClick={() => setActiveTab("form")}>
                  <span>Isi Formulir Sekarang</span>
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
