import { NotaryServiceInfo, ServiceCode, ClientProfileData, WorkflowStep, DocumentChecklistItem } from "@/types";

export const NOTARY_SERVICES: NotaryServiceInfo[] = [
  {
    id: "srv-1",
    code: "akta_jual_beli",
    title: "Akta Jual Beli (AJB) Tanah & Bangunan",
    category: "ppat",
    categoryLabel: "PPAT & Pertanahan",
    description: "Pembuatan akta peralihan hak atas tanah dan bangunan resmi PPAT untuk dasar balik nama di Kantor Pertanahan (BPN).",
    badgeText: "Layanan Favorit",
    estimatedDays: "3 - 5 Hari Kerja",
    iconName: "Building2",
    requiredFields: [
      "sellerName",
      "sellerNik",
      "sellerAddress",
      "sellerPhone",
      "sellerNpwp",
      "sellerMaritalStatus",
      "sellerSpouseName",
      "sellerSpouseNik",
      "buyerName",
      "buyerNik",
      "buyerAddress",
      "buyerPhone",
      "buyerNpwp",
      "certificateType",
      "certificateNumber",
      "nib",
      "landArea",
      "buildingArea",
      "location",
      "city",
      "province",
      "nopPbb",
      "njopPrice",
      "transactionPrice",
      "agreementDate",
      "paymentMethod",
      "downPayment",
      "bankEscrow",
    ],
  },
  {
    id: "srv-2",
    code: "akta_hibah",
    title: "Akta Hibah Properti & Tanah",
    category: "ppat",
    categoryLabel: "PPAT & Pertanahan",
    description: "Peralihan hak atas tanah/bangunan secara sukarela tanpa pembayaran antar anggota keluarga dengan persetujuan ahli waris.",
    badgeText: "Keluarga & Waris",
    estimatedDays: "3 - 5 Hari Kerja",
    iconName: "Gift",
    requiredFields: [
      "grantorName",
      "grantorNik",
      "grantorAddress",
      "grantorPhone",
      "grantorNpwp",
      "recipientName",
      "recipientNik",
      "recipientAddress",
      "recipientPhone",
      "relationship",
      "heirConsentNotes",
      "certificateType",
      "certificateNumber",
      "landArea",
      "buildingArea",
      "location",
      "city",
      "estimatedValue",
      "grantPurpose",
      "agreementDate",
    ],
  },
  {
    id: "srv-3",
    code: "akta_tukar_menukar",
    title: "Akta Tukar Menukar Hak atas Tanah",
    category: "ppat",
    categoryLabel: "PPAT & Pertanahan",
    description: "Perjanjian otentik pertukaran hak atas tanah atau properti antara dua pihak dengan atau tanpa uang kompensasi tambahan (opleg).",
    badgeText: "Properti",
    estimatedDays: "5 - 7 Hari Kerja",
    iconName: "RefreshCw",
    requiredFields: [
      "party1Name",
      "party1Nik",
      "party1Address",
      "party1CertNumber",
      "party1LandArea",
      "party1Location",
      "party1Value",
      "party2Name",
      "party2Nik",
      "party2Address",
      "party2CertNumber",
      "party2LandArea",
      "party2Location",
      "party2Value",
      "compensationAmount",
      "agreementDate",
    ],
  },
  {
    id: "srv-4",
    code: "hak_tanggungan",
    title: "Akta Pemberian Hak Tanggungan (APHT) & SKMHT",
    category: "ppat",
    categoryLabel: "PPAT & Pertanahan",
    description: "Pembebanan hak jaminan atas tanah (APHT) kepada Bank / Kreditur sebagai jaminan pelunasan hutang perbankan (UU No. 4/1996).",
    badgeText: "Perbankan",
    estimatedDays: "3 - 5 Hari Kerja",
    iconName: "Landmark",
    requiredFields: [
      "debtorName",
      "debtorNik",
      "debtorAddress",
      "debtorPhone",
      "creditorBank",
      "bankBranch",
      "bankRepresentative",
      "creditAgreementNumber",
      "creditAgreementDate",
      "loanAmount",
      "aphtAmount",
      "rankingOrder",
      "certificateType",
      "certificateNumber",
      "landArea",
      "location",
    ],
  },
  {
    id: "srv-5",
    code: "pembagian_hak_bersama",
    title: "Akta Pembagian Hak Bersama (APHB)",
    category: "ppat",
    categoryLabel: "PPAT & Pertanahan",
    description: "Pemisahan dan pembagian sertifikat tanah milik bersama hasil warisan atau pembelian bersama menjadi hak perorangan masing-masing.",
    badgeText: "Waris & Bersama",
    estimatedDays: "5 - 7 Hari Kerja",
    iconName: "PieChart",
    requiredFields: [
      "heirNames",
      "originType",
      "parentDeceasedName",
      "skhwNumber",
      "certificateNumber",
      "totalLandArea",
      "location",
      "portionDistribution",
      "compensationDetails",
      "agreementDate",
    ],
  },
  {
    id: "srv-6",
    code: "pendirian_badan_usaha",
    title: "Akta Pendirian PT / CV / Yayasan",
    category: "badan_usaha",
    categoryLabel: "Pendirian Badan Usaha",
    description: "Pembuatan akta pendirian perseroan terbatas, CV, atau yayasan lengkap hingga pengesahan SK Ditjen AHU Kemenkumham RI.",
    badgeText: "Bisnis & PT",
    estimatedDays: "2 - 4 Hari Kerja",
    iconName: "Briefcase",
    requiredFields: [
      "businessEntityForm",
      "companyNameProposed",
      "companyDomicileCity",
      "companyAddress",
      "businessSector",
      "kbliCodes",
      "authorizedCapital",
      "paidUpCapital",
      "parValuePerShare",
      "founder1Name",
      "founder1Nik",
      "founder1Npwp",
      "founder1Shares",
      "founder1Role",
      "founder2Name",
      "founder2Nik",
      "founder2Npwp",
      "founder2Shares",
      "founder2Role",
      "directorName",
      "commissionerName",
    ],
  },
  {
    id: "srv-7",
    code: "perubahan_anggaran_dasar",
    title: "Akta Perubahan Anggaran Dasar PT / RUPS",
    category: "badan_usaha",
    categoryLabel: "Pendirian Badan Usaha",
    description: "Perubahan susunan direksi/komisaris, pemegang saham, penambahan modal disetor, atau maksud & tujuan perseroan melalui RUPS.",
    badgeText: "Korporasi",
    estimatedDays: "2 - 3 Hari Kerja",
    iconName: "FileEdit",
    requiredFields: [
      "companyName",
      "companyNpwp",
      "nibCompany",
      "skKemenkumhamOld",
      "lastDeedNumber",
      "rupsDate",
      "rupsMeetingType",
      "changeType",
      "newDirectorName",
      "newCommissionerName",
      "newCapitalAmount",
      "newShareholderDetails",
      "newBusinessScope",
    ],
  },
  {
    id: "srv-8",
    code: "perjanjian_umum",
    title: "Perjanjian Kredit / Sewa / Kerjasama Bisnis",
    category: "perjanjian",
    categoryLabel: "Perjanjian & Kontrak",
    description: "Naskah otentik perjanjian kerjasama investasi, sewa-menyewa gedung/tanah, hutang-piutang, atau kesepakatan komersial berkekuatan eksekutorial.",
    badgeText: "Kontrak Hukum",
    estimatedDays: "2 - 3 Hari Kerja",
    iconName: "FileCheck",
    requiredFields: [
      "contractSubject",
      "contractType",
      "party1Name",
      "party1Nik",
      "party1Address",
      "party1Role",
      "party2Name",
      "party2Nik",
      "party2Address",
      "party2Role",
      "contractValue",
      "durationMonths",
      "startDate",
      "endDate",
      "penaltyClause",
      "jurisdictionCourt",
    ],
  },
  {
    id: "srv-9",
    code: "perjanjian_kawin",
    title: "Perjanjian Kawin (Pra-Nikah / Pisah Harta)",
    category: "perjanjian",
    categoryLabel: "Perjanjian & Kontrak",
    description: "Perjanjian pemisahan harta kekayaan sebelum perkawinan (prenuptial) atau selama perkawinan (postnuptial) sesuai Putusan MK No. 69/2015.",
    badgeText: "Perkawinan",
    estimatedDays: "2 Hari Kerja",
    iconName: "HeartHandshake",
    requiredFields: [
      "agreementSubtype",
      "husbandName",
      "husbandNik",
      "husbandBirthInfo",
      "husbandOccupation",
      "husbandAddress",
      "wifeName",
      "wifeNik",
      "wifeBirthInfo",
      "wifeOccupation",
      "wifeAddress",
      "marriageDateTarget",
      "kuaOrCatatanSipil",
      "husbandAssetDetails",
      "wifeAssetDetails",
      "householdExpenseClauses",
    ],
  },
  {
    id: "srv-10",
    code: "waris",
    title: "Akta Wasiat & Surat Keterangan Hak Waris",
    category: "waris",
    categoryLabel: "Keluarga & Waris",
    description: "Pernyataan wasiat otentik (testament) atau penetapan surat keterangan hak waris (SKHW) resmi untuk pendaftaran ke Pusat Daftar Wasiat Kemenkumham.",
    badgeText: "Hak Waris",
    estimatedDays: "3 - 5 Hari Kerja",
    iconName: "Scroll",
    requiredFields: [
      "testatorName",
      "testatorNik",
      "testatorBirthDate",
      "testatorAddress",
      "mentalCapacityDeclared",
      "heirDetails",
      "executorName",
      "executorNik",
      "bequeathedAssets",
      "specialConditions",
      "previousWillRevocation",
      "agreementDate",
    ],
  },
  {
    id: "srv-11",
    code: "legalisasi",
    title: "Legalisasi & Waarmerking Dokumen",
    category: "legalisasi",
    categoryLabel: "Legalisasi",
    description: "Pengesahan tanda tangan di hadapan Notaris (legalisasi), pendaftaran surat di bawah tangan (waarmerking), atau pencocokan fotokopi (legalisir).",
    badgeText: "Cepat / 1 Hari",
    estimatedDays: "1 Hari Kerja",
    iconName: "CheckSquare",
    requiredFields: [
      "legalizationType",
      "applicantName",
      "applicantNik",
      "applicantAddress",
      "applicantPhone",
      "documentTitle",
      "documentDate",
      "destinationAuthority",
      "copyCount",
      "purposeDescription",
    ],
  },
  {
    id: "srv-12",
    code: "surat_kuasa",
    title: "Surat Kuasa Notariil (Menjual / Bank / Umum)",
    category: "kuasa",
    categoryLabel: "Surat Kuasa",
    description: "Pemberian kuasa otentik berkekuatan hukum penuh untuk bertindak menjual properti, mewakili transaksi perbankan, atau pengurusan badan hukum.",
    badgeText: "Kuasa Sah",
    estimatedDays: "1 - 2 Hari Kerja",
    iconName: "ShieldAlert",
    requiredFields: [
      "powerType",
      "principalName",
      "principalNik",
      "principalAddress",
      "principalPhone",
      "spouseConsentName",
      "spouseConsentNik",
      "attorneyName",
      "attorneyNik",
      "attorneyAddress",
      "attorneyPhone",
      "authorizedAction",
      "targetPropertyOrBank",
      "expiryPeriod",
      "substitutionRight",
    ],
  },
];

// Helper to provide realistic, service-specific statutory workflows for each service
export function getServiceWorkflow(serviceCode: ServiceCode): WorkflowStep[] {
  switch (serviceCode) {
    case "akta_jual_beli":
      return [
        { id: 1, title: "1. Pemeriksaan Berkas & Penyerahan Sertifikat Asli", description: "Pemeriksaan KTP, KK, NPWP para pihak & fisik sertifikat tanah asli diserahkan ke PPAT", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Plotting & Pengecekan Sertifikat di BPN", description: "Pengecekan keabsahan sertifikat di Kantor Pertanahan (BPN) memastikan bebas sengketa, sita, atau blokir", status: "in_progress" },
        { id: 3, title: "3. Validasi Pajak PPh Final 2.5% & Setoran BPHTB 5%", description: "Validasi NTPN PPh Final Penjual di KPP Pajak & SSPD BPHTB Pembeli di Bapenda/Dispenda setempat", status: "pending" },
        { id: 4, title: "4. Perumusan Draf Minuta Akta PPAT & Persetujuan Pasangan", description: "Penyusunan komparisi, premis jual beli, dan klausul persetujuan suami/istri jika harta bersama", status: "pending" },
        { id: 5, title: "5. Pembacaan & Penandatanganan Fisik di Hadapan PPAT", description: "Para pihak (Penjual, Pasangan, Pembeli) wajib hadir langsung fisik didampingi minimal 2 orang saksi resmi", status: "pending" },
        { id: 6, title: "6. Pendaftaran Balik Nama ke BPN (PP No. 24/1997)", description: "PPAT menyerahkan berkas akta dan sertifikat asli ke BPN selambat-lambatnya 7 hari kerja sejak penandatanganan", status: "pending" },
        { id: 7, title: "7. Penyerahan Sertifikat Balik Nama & Pengarsipan Minuta", description: "Penyerahan sertifikat yang telah beralih nama kepada Pembeli dan penjilidan minuta akta abadi kantor PPAT", status: "pending" },
      ];

    case "akta_hibah":
      return [
        { id: 1, title: "1. Verifikasi Hubungan Darah & Persetujuan Seluruh Ahli Waris", description: "Pemeriksaan kartu keluarga dan surat persetujuan anak kandung/ahli waris agar tidak melanggar legitieme portie", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Pengecekan Sertifikat Tanah di Kantor Pertanahan (BPN)", description: "Memastikan objek tanah/bangunan yang dihibahkan bebas sengketa kepemilikan dan bebas beban hak tanggungan", status: "in_progress" },
        { id: 3, title: "3. Validasi Penilaian Pajak & Verifikasi BPHTB Hibah", description: "Perhitungan nilai NJKP/NJOP tanah dan penetapan BPHTB hibah wasiat di Bapenda", status: "pending" },
        { id: 4, title: "4. Perumusan Draf Akta Hibah PPAT Sukarela", description: "Penyusunan akta penyerahan cuma-cuma tanpa pembayaran atas dasar kasih sayang", status: "pending" },
        { id: 5, title: "5. Pembacaan & Tanda Tangan Fisik di Hadapan PPAT", description: "Dihadiri Pemberi Hibah, Pasangan/Ahli Waris yang menyetujui, Penerima Hibah, dan 2 saksi kantor", status: "pending" },
        { id: 6, title: "6. Pendaftaran Balik Nama Hibah ke BPN & Penyerahan Sertifikat", description: "Pengurusan balik nama hibah ke BPN dan penyerahan sertifikat baru kepada Penerima Hibah", status: "pending" },
      ];

    case "akta_tukar_menukar":
      return [
        { id: 1, title: "1. Pemeriksaan Fisik Kedua Sertifikat Tanah (Pihak 1 & 2)", description: "Pemeriksaan legalitas kepemilikan dan batas-batas tanah kedua belah pihak", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Pengecekan Ganda Kedua Sertifikat di BPN", description: "Pengecekan simultan di Kantor Pertanahan untuk sertifikat tanah milik Pihak Pertama dan Pihak Kedua", status: "in_progress" },
        { id: 3, title: "3. Penilaian Taksiran Nilai & Kesepakatan Uang Kompensasi", description: "Penetapan selisih nilai jika harga kedua tanah tidak imbang dan disepakati adanya uang kompensasi", status: "pending" },
        { id: 4, title: "4. Validasi Setoran Pajak PPh & BPHTB Kedua Pihak", description: "Kedua belah pihak wajib menyetor PPh dan BPHTB atas dasar nilai taksiran tanah masing-masing", status: "pending" },
        { id: 5, title: "5. Penandatanganan Akta Tukar Menukar di Depan PPAT", description: "Kedua belah pihak bersama pasangan sah menandatangani akta tukar menukar di hadapan PPAT & 2 saksi", status: "pending" },
        { id: 6, title: "6. Pendaftaran Balik Nama Ganda ke Kantor Pertanahan (BPN)", description: "Pendaftaran balik nama silang untuk kedua sertifikat tanah ke BPN", status: "pending" },
        { id: 7, title: "7. Penyerahan Kedua Sertifikat Baru yang Telah Beralih Nama", description: "Sertifikat tanah baru diserahkan masing-masing kepada pemilik baru yang sah", status: "pending" },
      ];

    case "pembagian_hak_bersama":
      return [
        { id: 1, title: "1. Verifikasi Silsilah Waris, Surat Kematian & SKHW Sah", description: "Pemeriksaan bukti kepemilikan bersama para ahli waris atas 1 objek sertifikat tanah warisan", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Pengecekan Sertifikat Bersama di BPN & KSWP Para Ahli Waris", description: "Pemeriksaan status bebas blokir sertifikat di Kantor Pertanahan dan status pajak para pemilik bersama", status: "in_progress" },
        { id: 3, title: "3. Perumusan Klausul Pelepasan Hak & Uang Santunan/Kompensasi", description: "Perumusan pernyataan pelepasan bagian hak oleh ahli waris lain dan penetapan kompensasi pengganti", status: "pending" },
        { id: 4, title: "4. Penandatanganan Akta APHB oleh Seluruh Ahli Waris di Depan PPAT", description: "Seluruh pemilik bersama hadir menandatangani akta APHB secara bulat tanpa ada yang terlewat", status: "pending" },
        { id: 5, title: "5. Pendaftaran Balik Nama Hak Tunggal ke BPN", description: "Pencatatan peralihan hak di BPN dari atas nama bersama menjadi nama tunggal penerima hak penuh", status: "pending" },
        { id: 6, title: "6. Penyerahan Sertifikat Hak Milik Tunggal Selesai", description: "Penyerahan sertifikat yang telah menjadi kepemilikan tunggal kepada pihak yang berhak", status: "pending" },
      ];

    case "hak_tanggungan":
      return [
        { id: 1, title: "1. Verifikasi PK Bank, SPPK & Sertifikat Agunan", description: "Pemeriksaan Perjanjian Kredit (PK), plafon pinjaman pokok, bunga, dan sertifikat tanah jaminan", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Pengecekan Sertifikat Bebas Sengketa di BPN", description: "Memastikan sertifikat agunan bebas sita, sengketa, dan belum dibebani hak tanggungan peringkat mendahului", status: "in_progress" },
        { id: 3, title: "3. Perumusan Klausul Janji-Janji Khusus APHT (UU No. 4/1996)", description: "Penyusunan klausul janji mengasuransikan, tidak menyewakan, dan janji penjualan di bawah tangan jika macet", status: "pending" },
        { id: 4, title: "4. Penandatanganan Akta APHT di Depan PPAT", description: "Dihadiri Debitur (Pemberi HT), Pasangan pemberi persetujuan, dan Kuasa Pejabat Bank Kreditur", status: "pending" },
        { id: 5, title: "5. Pendaftaran Elektronik ke Portal HT-el ATR/BPN", description: "Pengunggahan digital minuta APHT dan warkah pendukung ke sistem Hak Tanggungan Elektronik BPN", status: "pending" },
        { id: 6, title: "6. Penerbitan Sertifikat Hak Tanggungan Elektronik (SHT-el)", description: "Terbitnya SHT-el bertitel eksekutorial 'Demi Keadilan Berdasarkan Ketuhanan YME' dan diserahkan ke Bank", status: "pending" },
      ];

    case "pendirian_badan_usaha":
      return [
        { id: 1, title: "1. Pengecekan & Pemesanan Nama PT di AHU Online Kemenkumham", description: "Pengecekan keunikan usulan nama PT minimal 3 kata bahasa Indonesia sesuai PP No. 43/2011", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Perumusan Anggaran Dasar, Modal Disetor & Klasifikasi KBLI 5 Digit", description: "Penyusunan modal dasar, modal disetor (min 25%), susunan Direksi, Komisaris, dan rincian KBLI OSS RBA", status: "in_progress" },
        { id: 3, title: "3. Penandatanganan Minuta Akta Pendirian di Depan Notaris", description: "Para pendiri pemegang saham hadir menandatangani minuta akta pendirian di hadapan Notaris", status: "pending" },
        { id: 4, title: "4. Pengesahan SK AHU Menteri Hukum dan HAM RI", description: "Pengesahan status badan hukum perseroan secara elektronik hingga terbit SK AHU resmi Kemenkumham", status: "pending" },
        { id: 5, title: "5. Aktivasi NPWP Badan (DJP) & Penerbitan NIB di OSS RBA", description: "Pendaftaran NPWP Badan Usaha di Ditjen Pajak dan penerbitan Nomor Induk Berusaha (NIB) di OSS BKPM", status: "pending" },
        { id: 6, title: "6. Penyerahan Dokumen Legalitas Lengkap kepada Direksi", description: "Salinan Akta Pendirian, SK AHU, NPWP Badan, dan NIB diserahkan lengkap kepada Direktur Utama", status: "pending" },
      ];

    case "perubahan_anggaran_dasar":
      return [
        { id: 1, title: "1. Pemeriksaan Risalah RUPS / Sirkuler & Dokumen SK AHU Lama", description: "Verifikasi kuorum kehadiran pemegang saham, keabsahan keputusan RUPS, dan SK AHU terakhir perseroan", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Perumusan Akta Pernyataan Keputusan RUPS (PK RUPS)", description: "Penyusunan akta notaris mengenai pergantian pengurus, peningkatan modal, atau penambahan KBLI", status: "in_progress" },
        { id: 3, title: "3. Penandatanganan Minuta Akta di Depan Notaris", description: "Direktur Utama atau kuasa yang ditunjuk RUPS hadir menandatangani minuta akta perubahan di hadapan Notaris", status: "pending" },
        { id: 4, title: "4. Pengajuan Persetujuan / Pemberitahuan ke AHU Online Kemenkumham", description: "Pelaporan perubahan data anggaran dasar ke sistem Ditjen AHU Kementerian Hukum dan HAM RI", status: "pending" },
        { id: 5, title: "5. Penerbitan Surat Penerimaan Pemberitahuan / SK Persetujuan AHU", description: "Penerbitan bukti pengesahan perubahan anggaran dasar dari Menkumham dan penyerahan salinan ke Direksi", status: "pending" },
      ];

    case "perjanjian_umum":
      return [
        { id: 1, title: "1. Pemeriksaan Identitas Para Pihak & Bukti Objek Sewa/Kerjasama", description: "Pemeriksaan KTP, KK, NPWP para pihak dan bukti hak milik sah atas objek yang disewakan/dikerjasamakan", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Penyelarasan Klausul Komersial & Term Sheet", description: "Penyepakatan nilai sewa, jangka waktu, uang deposit jaminan, batasan renovasi, dan ketentuan biaya utilitas", status: "in_progress" },
        { id: 3, title: "3. Perumusan Draf Minuta Akta Perjanjian Sewa / Kontrak Otentik", description: "Penyusunan pasal-pasal hak & kewajiban, wanprestasi, denda keterlambatan, keadaan kahar, dan domisili hukum", status: "pending" },
        { id: 4, title: "4. Pembacaan Akta & Penandatanganan di Hadapan Notaris", description: "Para pihak hadir langsung mendengarkan pembacaan akta dan menandatangani di hadapan Notaris & 2 saksi", status: "pending" },
        { id: 5, title: "5. Penyerahan Salinan Resmi Akta Otentik kepada Pemilik & Penyewa", description: "Pemberian salinan resmi akta otentik berkekuatan pembuktian sempurna kepada masing-masing pihak", status: "pending" },
      ];

    case "perjanjian_kawin":
      return [
        { id: 1, title: "1. Konsultasi Yuridis & Inventarisasi Aset Bawaan Calon Mempelai", description: "Pemeriksaan identitas calon suami-istri dan rincian inventaris harta kekayaan pribadi masing-masing", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Perumusan Draf Klausul Pemisahan Harta Murni / Terbatas", description: "Penyusunan pasal pemisahan harta kekayaan dan utang pribadi sesuai Putusan MK No. 69/PUU-XIII/2015", status: "in_progress" },
        { id: 3, title: "3. Pembacaan & Penandatanganan Akta Otentik di Depan Notaris", description: "Kedua calon mempelai menandatangani minuta akta perjanjian perkawinan di hadapan Notaris dan 2 saksi", status: "pending" },
        { id: 4, title: "4. Pendaftaran & Pencatatan ke KUA / Disdukcapil Setempat", description: "Pendaftaran perjanjian kawin ke instansi pencatat nikah agar mengikat secara hukum terhadap pihak ketiga", status: "pending" },
        { id: 5, title: "5. Penyerahan Grosse Akta Salinan Resmi kepada Suami dan Istri", description: "Penyerahan salinan resmi grosse akta perjanjian perkawinan kepada pihak suami dan istri", status: "pending" },
      ];

    case "waris":
      return [
        { id: 1, title: "1. Pemeriksaan Silsilah Darah, Akta Kelahiran & Surat Kematian Pewaris", description: "Pemeriksaan susunan ahli waris sah garis keturunan ke atas, ke bawah, dan ke samping", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Pengecekan Wasiat ke Pusat Daftar Wasiat Ditjen AHU Kemenkumham RI", description: "Pengecekan database wasiat nasional untuk memastikan tidak ada akta wasiat lain yang membatalkan", status: "in_progress" },
        { id: 3, title: "3. Penghitungan Bagian Hak Waris Mutlak (Legitieme Portie) & Draf Akta", description: "Penyusunan rincian pembagian harta waris atau draf akta wasiat sesuai ketentuan hukum perdata/Islam", status: "pending" },
        { id: 4, title: "4. Pembacaan Akta Tertutup/Terbuka di Depan Notaris Dihadiri 2 Saksi", description: "Pewasiat/Ahli waris menandatangani naskah akta didampingi minimal 2 orang saksi sah kantor notaris", status: "pending" },
        { id: 5, title: "5. Pelaporan Wajib Notaris ke Balai Harta Peninggalan & Ditjen AHU", description: "Pengiriman laporan pendaftaran akta wasiat ke pusat daftar wasiat Kementerian Hukum dan HAM RI", status: "pending" },
        { id: 6, title: "6. Penyerahan Salinan Resmi Akta Waris kepada Ahli Waris / Eksekutor", description: "Penyerahan salinan resmi akta otentik kepada pihak yang ditunjuk untuk pelaksanaan pembagian harta", status: "pending" },
      ];

    case "legalisasi":
      return [
        { id: 1, title: "1. Pemeriksaan Fisik Dokumen Asli & KTP/Paspor Penandatangan", description: "Pemeriksaan fisik identitas pemohon dan memastikan naskah dokumen asli tidak ada coretan atau blanko kosong", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Konfirmasi Pemahaman Isi Dokumen & Kebebasan Kehendak (Free Will)", description: "Notaris memastikan penandatangan memahami isi surat, berwenang bertindak, dan tanpa paksaan pihak lain", status: "in_progress" },
        { id: 3, title: "3. Penandatanganan Langsung Fisik Para Pihak di Hadapan Notaris", description: "Para pihak membubuhkan tanda tangan basah langsung seketika itu juga di hadapan Pejabat Notaris", status: "pending" },
        { id: 4, title: "4. Pencatatan Buku Repertorium, Peneraan Cap Timbul & Penyerahan", description: "Pemberian nomor legalisasi resmi pada buku repertorium kantor, pembubuhan meterai, cap segel timbul, dan penyerahan", status: "pending" },
      ];

    case "surat_kuasa":
      return [
        { id: 1, title: "1. Pemeriksaan Identitas Pemberi Kuasa, Penerima Kuasa & Objek Hak", description: "Pemeriksaan KTP para pihak dan bukti kepemilikan aset/objek yang akan dikuasakan", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Verifikasi Persetujuan Pasangan Pemberi Kuasa", description: "Memastikan persetujuan suami/istri pemberi kuasa jika kuasa berkaitan dengan pengalihan harta bersama", status: "in_progress" },
        { id: 3, title: "3. Perumusan Batasan Wewenang Kuasa Khusus & Hak Substitusi", description: "Penyusunan tindakan hukum spesifik yang dikuasakan dan ketentuan pencabutan kuasa Pasal 1813 KUHPerdata", status: "pending" },
        { id: 4, title: "4. Pembacaan & Penandatanganan Minuta Akta di Hadapan Notaris", description: "Pemberi kuasa menandatangani minuta akta di hadapan Notaris didampingi 2 orang saksi resmi", status: "pending" },
        { id: 5, title: "5. Pencatatan ke Buku Repertorium & Penyerahan Salinan Kuasa Otentik", description: "Pemberian nomor register akta otentik dan penyerahan salinan resmi berkekuatan pembuktian sempurna", status: "pending" },
      ];

    default:
      return [
        { id: 1, title: "1. Pengumpulan Berkas Awal", description: "Pemeriksaan identitas para pihak dan objek transaksi hukum", status: "completed", completedAt: "Hari ini" },
        { id: 2, title: "2. Verifikasi Yuridis & Kepemilikan", description: "Validasi keabsahan data pendukung dan kepatuhan peraturan yang berlaku", status: "in_progress" },
        { id: 3, title: "3. Perumusan Draf Akta Otentik", description: "Penyusunan klausul hukum perjanjian resmi kantor Notaris / PPAT", status: "pending" },
        { id: 4, title: "4. Pembacaan & Penandatanganan Fisik", description: "Dihadiri para pihak dan saksi di hadapan Pejabat Notaris / PPAT", status: "pending" },
        { id: 5, title: "5. Pendaftaran & Pelaporan ke Instansi Terkait", description: "Pencatatan resmi ke instansi pemerintah berwenang atau buku register kantor", status: "pending" },
        { id: 6, title: "6. Penyerahan Salinan Resmi Akta Selesai", description: "Dokumen resmi diserahkan kepada para pihak yang berhak menerima", status: "pending" },
      ];
  }
}

// Helper to provide real-world statutory document requirements for each service
export function getServiceChecklist(serviceCode: ServiceCode): DocumentChecklistItem[] {
  switch (serviceCode) {
    case "akta_jual_beli":
      return [
        { id: "chk-ajb-1", title: "Asli Sertifikat Tanah (SHM/HGB)", description: "Wajib diserahkan ke PPAT untuk pengecekan BPN", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-ajb-2", title: "KTP & Kartu Keluarga (Penjual & Pembeli)", description: "Identitas domisili aktif para pihak", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-ajb-3", title: "Buku Nikah & KTP Pasangan Penjual", description: "Persetujuan suami/istri jika harta bersama", status: "action_needed", actionLabel: "Periksa Nikah", actionType: "verify_physical" },
        { id: "chk-ajb-4", title: "SPPT & Bukti Lunas PBB 5 Tahun Terakhir", description: "Pemeriksaan lunas pajak bumi dan bangunan", status: "pending", actionLabel: "Cek PBB", actionType: "verify_physical" },
        { id: "chk-ajb-5", title: "Hasil Pengecekan Sertifikat BPN", description: "Bebas sengketa, sita jaminan, atau blokir", status: "pending", actionLabel: "Pengecekan BPN", actionType: "kswp" },
        { id: "chk-ajb-6", title: "Validasi KSWP Ditjen Pajak (DJP)", description: "Konfirmasi status wajib pajak patuh", status: "pending", actionLabel: "Validasi KSWP", actionType: "kswp" },
        { id: "chk-ajb-7", title: "SSP PPh Final 2.5% Penjual", description: "Bukti setor pajak penghasilan NTPN valid", status: "pending", actionLabel: "Unggah Bukti", actionType: "upload" },
        { id: "chk-ajb-8", title: "SSPD BPHTB 5% Pembeli", description: "Bukti setor & validasi Dispenda/Bapenda", status: "pending", actionLabel: "Unggah Bukti", actionType: "upload" },
      ];

    case "akta_hibah":
      return [
        { id: "chk-hib-1", title: "Asli Sertifikat Tanah Objek Hibah", description: "Sertifikat hak milik / guna bangunan", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-hib-2", title: "KTP & Kartu Keluarga Pemberi & Penerima", description: "Identitas kependudukan para pihak", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-hib-3", title: "Akta Kelahiran / Bukti Hubungan Darah", description: "Menjamin ketiadaan sengketa keluarga", status: "pending", actionLabel: "Unggah Akta", actionType: "upload" },
        { id: "chk-hib-4", title: "Surat Persetujuan Seluruh Ahli Waris", description: "Menghormati hak bagian mutlak (legitieme portie)", status: "pending", actionLabel: "Periksa Surat", actionType: "verify_physical" },
        { id: "chk-hib-5", title: "SPPT PBB & Bukti Lunas Tahun Terakhir", description: "Lunas pajak bumi dan bangunan", status: "pending", actionLabel: "Verifikasi PBB", actionType: "verify_physical" },
        { id: "chk-hib-6", title: "Validasi KSWP & BPHTB Hibah", description: "Perhitungan tarif pajak hibah keluarga", status: "pending", actionLabel: "Validasi Pajak", actionType: "kswp" },
      ];

    case "akta_tukar_menukar":
      return [
        { id: "chk-tuk-1", title: "Asli Sertifikat Tanah Pihak Pertama", description: "Sertifikat objek tanah pertama", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-tuk-2", title: "Asli Sertifikat Tanah Pihak Kedua", description: "Sertifikat objek tanah kedua", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-tuk-3", title: "KTP, KK, & NPWP Kedua Belah Pihak", description: "Identitas hukum kedua pihak penukar", status: "pending", actionLabel: "Verifikasi KTP", actionType: "verify_physical" },
        { id: "chk-tuk-4", title: "Pengecekan Sertifikat di BPN Kedua Objek", description: "Keabsahan status kedua sertifikat", status: "pending", actionLabel: "Cek BPN", actionType: "kswp" },
        { id: "chk-tuk-5", title: "Bukti Kesepakatan Kompensasi (Opleg)", description: "Surat penentuan selisih nilai jika ada", status: "pending", actionLabel: "Periksa Naskah", actionType: "verify_physical" },
      ];

    case "hak_tanggungan":
      return [
        { id: "chk-ht-1", title: "Asli Sertifikat Tanah Agunan", description: "Objek pembebanan hak jaminan bank", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-ht-2", title: "Salinan Akta Perjanjian Kredit (PK) & SPPK", description: "Perjanjian pokok fasilitas kredit perbankan", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-ht-3", title: "KTP Debitur & Persetujuan Pasangan", description: "Kewenangan bertindak menjaminkan aset", status: "pending", actionLabel: "Periksa KTP", actionType: "verify_physical" },
        { id: "chk-ht-4", title: "Surat Kuasa Direksi / Pimpinan Bank", description: "Kewenangan pejabat bank penandatangan", status: "pending", actionLabel: "Cek SK Bank", actionType: "verify_physical" },
        { id: "chk-ht-5", title: "Hasil Pengecekan Sertifikat BPN", description: "Bebas dari beban hak tanggungan terdahulu", status: "pending", actionLabel: "Cek BPN", actionType: "kswp" },
      ];

    case "pembagian_hak_bersama":
      return [
        { id: "chk-aphb-1", title: "Asli Sertifikat Induk Hak Bersama", description: "Sertifikat tanah milik bersama", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin PPAT" },
        { id: "chk-aphb-2", title: "Surat Keterangan Hak Waris (SKHW)", description: "Penetapan ahli waris sah dari lurah/camat/notaris", status: "pending", actionLabel: "Periksa SKHW", actionType: "verify_physical" },
        { id: "chk-aphb-3", title: "Akta Kematian Pewaris", description: "Bukti sah meninggalnya pemilik asal", status: "pending", actionLabel: "Unggah Akta", actionType: "upload" },
        { id: "chk-aphb-4", title: "KTP & KK Seluruh Pemegang Bagian", description: "Seluruh ahli waris wajib menandatangani", status: "pending", actionLabel: "Cek Berkas", actionType: "verify_physical" },
        { id: "chk-aphb-5", title: "Gambar Denah Rencana Pemecahan Tanah", description: "Peta bidang pembagian luas masing-masing", status: "pending", actionLabel: "Cek Denah", actionType: "verify_physical" },
      ];

    case "pendirian_badan_usaha":
      return [
        { id: "chk-pt-1", title: "KTP & NPWP Seluruh Pendiri & Pengurus", description: "Direktur, Komisaris, dan Pemegang Saham", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-pt-2", title: "Bukti Pemesanan Nama PT AHU Kemenkumham", description: "Status ketersediaan nama disetujui", status: "pending", actionLabel: "Cek AHU", actionType: "kswp" },
        { id: "chk-pt-3", title: "Bukti Alamat / Surat Domisili Kantor", description: "Sewa gedung / kepemilikan domisili usaha", status: "pending", actionLabel: "Unggah Dokumen", actionType: "upload" },
        { id: "chk-pt-4", title: "Pernyataan Setoran Modal Pendiri", description: "Minimal 25% modal dasar telah disetor", status: "pending", actionLabel: "Periksa Bukti", actionType: "verify_physical" },
        { id: "chk-pt-5", title: "Rincian Bidang Usaha KBLI 5 Digit", description: "Sesuai sistem klasifikasi OSS RBA", status: "pending", actionLabel: "Cek KBLI", actionType: "verify_physical" },
      ];

    case "perubahan_anggaran_dasar":
      return [
        { id: "chk-pad-1", title: "Akta Pendirian & Perubahan Terakhir Beserta SK", description: "Naskah anggaran dasar sah terakhir", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-pad-2", title: "NPWP Badan & Nomor Induk Berusaha (NIB)", description: "Legalitas identitas usaha aktif", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-pad-3", title: "Risalah / Berita Acara RUPS Pemegang Saham", description: "Keputusan kuorum sah pemegang saham", status: "pending", actionLabel: "Periksa Risalah", actionType: "verify_physical" },
        { id: "chk-pad-4", title: "Daftar Hadir & Surat Kuasa RUPS", description: "Kehadiran fisik/kuasa pemilik saham", status: "pending", actionLabel: "Verifikasi Hadir", actionType: "verify_physical" },
        { id: "chk-pad-5", title: "KTP & NPWP Pengurus Baru (Jika Ada)", description: "Identitas direktur/komisaris baru", status: "pending", actionLabel: "Unggah Identitas", actionType: "upload" },
      ];

    case "perjanjian_umum":
      return [
        { id: "chk-kontrak-1", title: "KTP, KK, & NPWP Pihak Pertama", description: "Identitas lengkap pihak pemberi kontrak/sewa", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-kontrak-2", title: "KTP, KK, & NPWP Pihak Kedua", description: "Identitas lengkap pihak penerima kontrak/penyewa", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-kontrak-3", title: "Bukti Hak Milik Objek Perjanjian", description: "Sertifikat / BPKB / Faktur kepemilikan aset", status: "pending", actionLabel: "Periksa Hak", actionType: "verify_physical" },
        { id: "chk-kontrak-4", title: "Draf Pokok Kerjasama / Term Sheet", description: "Klausul komersial & ketentuan pembayaran", status: "pending", actionLabel: "Tinjau Klausul", actionType: "verify_physical" },
      ];

    case "perjanjian_kawin":
      return [
        { id: "chk-kawin-1", title: "KTP & Kartu Keluarga Calon Suami & Istri", description: "Identitas para calon mempelai", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-kawin-2", title: "Surat Pengantar Kelurahan (Model N1-N4)", description: "Pernyataan status belum/pernah menikah", status: "pending", actionLabel: "Unggah N1-N4", actionType: "upload" },
        { id: "chk-kawin-3", title: "Daftar Inventaris Aset Harta Bawaan", description: "Rincian harta pribadi masing-masing pihak", status: "pending", actionLabel: "Periksa Daftar", actionType: "verify_physical" },
        { id: "chk-kawin-4", title: "Rekomendasi / Jadwal Nikah KUA / Disdukcapil", description: "Target tanggal pencatatan pernikahan", status: "pending", actionLabel: "Konfirmasi KUA", actionType: "verify_physical" },
      ];

    case "waris":
      return [
        { id: "chk-waris-1", title: "KTP & KK Pewaris (Pemberi Wasiat)", description: "Identitas kependudukan pewasiat", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-waris-2", title: "Surat Keterangan Kematian (Jika Terbuka)", description: "Surat kematian resmi dari kelurahan/RS", status: "pending", actionLabel: "Unggah Bukti", actionType: "upload" },
        { id: "chk-waris-3", title: "KTP & Akta Lahir Seluruh Ahli Waris", description: "Pembuktian susunan garis keturunan darah", status: "pending", actionLabel: "Verifikasi Ahli Waris", actionType: "verify_physical" },
        { id: "chk-waris-4", title: "Bukti Cek Pusat Wasiat Ditjen AHU", description: "Memastikan ketiadaan wasiat terdahulu", status: "pending", actionLabel: "Cek AHU Wasiat", actionType: "kswp" },
        { id: "chk-waris-5", title: "Bukti Asli Kepemilikan Harta Waris", description: "Sertifikat tanah, bilyet deposito, tabungan", status: "pending", actionLabel: "Periksa Aset", actionType: "verify_physical" },
      ];

    case "legalisasi":
      return [
        { id: "chk-leg-1", title: "Naskah Asli Dokumen yang Dilegalisasi", description: "Bebas dari coretan atau perubahan sepihak", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-leg-2", title: "KTP / Paspor Asli Para Penandatangan", description: "Pencocokan tanda tangan & identitas fisik", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-leg-3", title: "Surat Kuasa / SK Direksi (Jika Badan Hukum)", description: "Kewenangan bertindak mewakili entitas", status: "pending", actionLabel: "Periksa SK", actionType: "verify_physical" },
      ];

    case "surat_kuasa":
      return [
        { id: "chk-sku-1", title: "KTP & KK Pemberi Kuasa", description: "Identitas pihak pemilik hak asal", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-sku-2", title: "KTP Penerima Kuasa", description: "Identitas pihak yang ditunjuk bertindak", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-sku-3", title: "Persetujuan Pasangan Pemberi Kuasa", description: "Wajib jika kuasa terkait penjualan harta bersama", status: "pending", actionLabel: "Periksa Persetujuan", actionType: "verify_physical" },
        { id: "chk-sku-4", title: "Bukti Dokumen Objek yang Dikuasakan", description: "Sertifikat / Buku Tabungan / Perjanjian terkait", status: "pending", actionLabel: "Periksa Objek", actionType: "verify_physical" },
      ];

    default:
      return [
        { id: "chk-def-1", title: "KTP & Identitas Pemohon", description: "Kartu Tanda Penduduk yang masih berlaku", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-def-2", title: "Kartu Keluarga (KK)", description: "Data susunan anggota keluarga sah", status: "verified", verifiedAt: "Hari ini", verifiedBy: "Admin Notaris" },
        { id: "chk-def-3", title: "NPWP Pribadi Pemohon", description: "Nomor Pokok Wajib Pajak aktif", status: "pending", actionLabel: "Cek NPWP", actionType: "kswp" },
        { id: "chk-def-4", title: "Dokumen Pendukung Permohonan", description: "Surat bukti kepemilikan hak objek", status: "pending", actionLabel: "Unggah Dokumen", actionType: "upload" },
      ];
  }
}

// Pre-fill helper mapping client profile data into service form inputs automatically
export function autoFillServiceForm(
  serviceCode: ServiceCode,
  client: ClientProfileData | null
): Record<string, any> {
  if (!client) return {};

  const baseData = {
    fullName: client.fullName || "",
    nik: client.nik || "",
    address: client.registeredAddress || "",
    phone: client.phone || "",
    email: client.email || "",
    npwp: client.npwp || "",
    placeOfBirth: client.placeOfBirth || "Jakarta",
    dateOfBirth: client.dateOfBirth || "1985-05-14",
    occupation: client.occupation || "Wiraswasta",
    maritalStatus: client.maritalStatus || "Menikah",
    spouseName: client.spouseName || "Siti Aminah",
    spouseNik: client.spouseNik || "3201987654320002",
  };

  const today = new Date().toISOString().split("T")[0];

  switch (serviceCode) {
    case "akta_jual_beli":
      return {
        sellerName: baseData.fullName,
        sellerNik: baseData.nik,
        sellerAddress: baseData.address,
        sellerPhone: baseData.phone,
        sellerEmail: baseData.email,
        sellerNpwp: baseData.npwp,
        sellerMaritalStatus: baseData.maritalStatus,
        sellerSpouseName: baseData.spouseName,
        sellerSpouseNik: baseData.spouseNik,
        buyerName: "Ahmad Fauzi, S.E.",
        buyerNik: "3172098765430009",
        buyerAddress: "Jl. Gatot Subroto No. 88, Menteng Dalam, Tebet, Jakarta Selatan",
        buyerPhone: "081399887766",
        buyerNpwp: "03.221.890.1-014.000",
        certificateType: "Hak Milik (SHM)",
        certificateNumber: "SHM No. 12345/Kebayoran Baru",
        nib: "09.02.04.05.01234",
        landArea: "250",
        buildingArea: "180",
        location: "Jl. Senopati No. 18, RT 004 / RW 002",
        city: "Jakarta Selatan",
        province: "DKI Jakarta",
        nopPbb: "31.71.050.004.018-0021.0",
        njopPrice: "4200000000",
        transactionPrice: "5500000000",
        agreementDate: today,
        paymentMethod: "Escrow / Rekening Penampung Notaris",
        downPayment: "1000000000",
        bankEscrow: "BCA Kantor Cabang Sudirman (No. Rek: 012-9988-7711)",
      };

    case "akta_hibah":
      return {
        grantorName: baseData.fullName,
        grantorNik: baseData.nik,
        grantorAddress: baseData.address,
        grantorPhone: baseData.phone,
        grantorNpwp: baseData.npwp,
        recipientName: "Muhammad Rizky Pratama",
        recipientNik: "3171098877660004",
        recipientAddress: baseData.address,
        recipientPhone: "081288776655",
        relationship: "Anak Kandung",
        heirConsentNotes: "Disetujui seluruh calon ahli waris sah tanpa paksaan",
        certificateType: "Hak Milik (SHM)",
        certificateNumber: "SHM No. 8899/Pancoran",
        landArea: "180",
        buildingArea: "120",
        location: "Jl. Pengadegan Timur No. 12, Pancoran",
        city: "Jakarta Selatan",
        estimatedValue: "2800000000",
        grantPurpose: "Hibah sukarela orang tua kepada anak kandung",
        agreementDate: today,
      };

    case "akta_tukar_menukar":
      return {
        party1Name: baseData.fullName,
        party1Nik: baseData.nik,
        party1Address: baseData.address,
        party1CertNumber: "SHM No. 4455/Pasar Minggu",
        party1LandArea: "300",
        party1Location: "Jl. TB Simatupang No. 25, Pasar Minggu, Jakarta Selatan",
        party1Value: "4500000000",
        party2Name: "Ir. Hendra Gunawan",
        party2Nik: "3273012345670008",
        party2Address: "Jl. Dago Asri No. 14, Coblong, Kota Bandung",
        party2CertNumber: "SHM No. 2211/Coblong",
        party2LandArea: "450",
        party2Location: "Jl. Dago Asri No. 14, Coblong, Kota Bandung",
        party2Value: "4200000000",
        compensationAmount: "300000000",
        agreementDate: today,
      };

    case "hak_tanggungan":
      return {
        debtorName: baseData.fullName,
        debtorNik: baseData.nik,
        debtorAddress: baseData.address,
        debtorPhone: baseData.phone,
        creditorBank: "PT Bank Mandiri (Persero) Tbk",
        bankBranch: "Kantor Cabang Sudirman Jakarta",
        bankRepresentative: "Drs. Benny Irawan (Vice President Commercial Banking)",
        creditAgreementNumber: "PK/MDR-SDR/2026/089",
        creditAgreementDate: today,
        loanAmount: "3500000000",
        aphtAmount: "4375000000",
        rankingOrder: "Peringkat I (Pertama)",
        certificateType: "Hak Milik (SHM)",
        certificateNumber: "SHM No. 12345/Kebayoran Baru",
        landArea: "250",
        location: "Jl. Senopati No. 18, Kebayoran Baru, Jakarta Selatan",
      };

    case "pembagian_hak_bersama":
      return {
        heirNames: `${baseData.fullName}, Bambang Santoso, Siti Rahayu`,
        originType: "Pewarisan Orang Tua Kandung",
        parentDeceasedName: "Alm. H. Soedirman Santoso",
        skhwNumber: "SKHW/045/KEL-KBY/2026",
        certificateNumber: "SHM No. 9901/Cilandak",
        totalLandArea: "600",
        location: "Jl. Fatmawati Raya No. 45, Cilandak, Jakarta Selatan",
        portionDistribution: `${baseData.fullName} (Kavling A, Luas 200 m²), Bambang (Kavling B, Luas 200 m²), Siti Rahayu (Kavling C, Luas 200 m²)`,
        compensationDetails: "Pembagian seimbang tanpa kompensasi uang tunai",
        agreementDate: today,
      };

    case "pendirian_badan_usaha":
      return {
        businessEntityForm: "Perseroan Terbatas (PT Biasa)",
        companyNameProposed: client.companyName || "PT PRIMA SOLUSI NUSANTARA",
        companyDomicileCity: "Jakarta Selatan",
        companyAddress: client.companyAddress || "Gedung Cyber 2 Tower Lt. 15, Jl. HR Rasuna Said, Jakarta Selatan",
        businessSector: "Aktivitas Konsultasi Manajemen & Pengembangan Perangkat Lunak",
        kbliCodes: "62019 (Aktivitas Pemrograman Komputer), 70209 (Konsultasi Bisnis & Manajemen)",
        authorizedCapital: "1000000000",
        paidUpCapital: "250000000",
        parValuePerShare: "1000000",
        founder1Name: baseData.fullName,
        founder1Nik: baseData.nik,
        founder1Npwp: baseData.npwp,
        founder1Shares: "150",
        founder1Role: "Direktur Utama",
        founder2Name: baseData.spouseName,
        founder2Nik: baseData.spouseNik,
        founder2Npwp: "02.345.678.9-015.000",
        founder2Shares: "100",
        founder2Role: "Komisaris Utama",
        directorName: baseData.fullName,
        commissionerName: baseData.spouseName,
      };

    case "perubahan_anggaran_dasar":
      return {
        companyName: client.companyName || "PT NUSA KARYA JAYA",
        companyNpwp: client.companyNpwp || "02.345.678.9-015.000",
        nibCompany: "1234567890123",
        skKemenkumhamOld: "AHU-0012345.AH.01.01.TAHUN 2024",
        lastDeedNumber: "Akta No. 12 Tanggal 15 Januari 2024",
        rupsDate: today,
        rupsMeetingType: "RUPS Luar Biasa (Sirkuler Pemegang Saham)",
        changeType: "Perubahan Susunan Direksi & Penambahan Modal Disetor",
        newDirectorName: baseData.fullName,
        newCommissionerName: "Drs. Hendro Wibowo, M.M.",
        newCapitalAmount: "2000000000",
        newShareholderDetails: `${baseData.fullName} (60%), Investor Baru PT Mitra Gemilang (40%)`,
        newBusinessScope: "Perluasan ke Perdagangan Ekspor Impor & Logistik",
      };

    case "perjanjian_umum":
      return {
        contractSubject: "Perjanjian Sewa Menyewa Gedung Kantor Komersial",
        contractType: "Sewa Menyewa Properti Komersial",
        party1Name: baseData.fullName,
        party1Nik: baseData.nik,
        party1Address: baseData.address,
        party1Role: "Pihak Pertama (Pemilik Gedung / Yang Menyewakan)",
        party2Name: "PT Global Artha Solusindo (diwakili Direktur Utama Bpk. Ferry Salim)",
        party2Nik: "3174098877660002",
        party2Address: "Jl. Sudirman Kav. 25, Menara Batavia Lt. 8, Jakarta Pusat",
        party2Role: "Pihak Kedua (Penyewa Gedung)",
        contractValue: "480000000",
        durationMonths: "24",
        startDate: today,
        endDate: new Date(Date.now() + 730 * 86400000).toISOString().split("T")[0],
        penaltyClause: "Denda 1 per mil per hari keterlambatan pembayaran",
        jurisdictionCourt: "Pengadilan Negeri Jakarta Selatan",
      };

    case "perjanjian_kawin":
      return {
        agreementSubtype: "Perjanjian Kawin Pemisahan Harta Murni (Prenuptial Agreement)",
        husbandName: baseData.fullName,
        husbandNik: baseData.nik,
        husbandBirthInfo: `${baseData.placeOfBirth}, 14 Mei 1985`,
        husbandOccupation: baseData.occupation,
        husbandAddress: baseData.address,
        wifeName: baseData.spouseName,
        wifeNik: baseData.spouseNik,
        wifeBirthInfo: "Bandung, 20 Agustus 1989",
        wifeOccupation: "Praktisi Hukum & Dosen",
        wifeAddress: "Jl. Merdeka Raya Kav. 12, Coblong, Kota Bandung",
        marriageDateTarget: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
        kuaOrCatatanSipil: "Kantor Urusan Agama (KUA) Kecamatan Kebayoran Baru, Jakarta Selatan",
        husbandAssetDetails: "1 Unit Rumah Tinggal di Kebayoran Baru (SHM 12345), Portofolio Saham BEI, dan Rekening Tabungan BCA",
        wifeAssetDetails: "1 Unit Apartemen di Bandung (HMSRS 8899), 1 Mobil Honda HR-V, dan Tabungan Deposito Bank Mandiri",
        householdExpenseClauses: "Biaya kebutuhan keluarga, pendidikan anak, dan tempat tinggal dipikul bersama secara proporsional",
      };

    case "waris":
      return {
        testatorName: baseData.fullName,
        testatorNik: baseData.nik,
        testatorBirthDate: "Jakarta, 14 Mei 1985",
        testatorAddress: baseData.address,
        mentalCapacityDeclared: "Dinyatakan sehat rohani dan jasmani serta cakap melakukan perbuatan hukum di hadapan Notaris",
        heirDetails: `1. ${baseData.spouseName} (Istri Sah)\n2. Muhammad Rizky Pratama (Anak Kandung)\n3. Nabila Putri Santoso (Anak Kandung)`,
        executorName: "Bambang Pamungkas, S.H. (Advokat & Konsultan Hukum)",
        executorNik: "3171098877660003",
        bequeathedAssets: "Seluruh hak atas tanah dan bangunan SHM No. 12345 Kebayoran Baru dan tabungan atas nama Pewasiat",
        specialConditions: "Aset tidak boleh diperjualbelikan sebelum anak terkecil menyelesaikan jenjang strata satu (S1)",
        previousWillRevocation: "Mencabut dan membatalkan seluruh surat wasiat atau hibah wasiat yang pernah dibuat sebelumnya",
        agreementDate: today,
      };

    case "legalisasi":
      return {
        legalizationType: "Legalisasi (Penandatanganan Langsung Fisik di Hadapan Notaris)",
        applicantName: baseData.fullName,
        applicantNik: baseData.nik,
        applicantAddress: baseData.address,
        applicantPhone: baseData.phone,
        documentTitle: "Surat Pernyataan Kesanggupan Pembayaran & Kerjasama Pengadaan",
        documentDate: today,
        destinationAuthority: "Kementerian Pekerjaan Umum dan Perumahan Rakyat (PUPR) RI",
        copyCount: "3 (Tiga) Rangkap Asli",
        purposeDescription: "Persyaratan verifikasi tender pengadaan barang dan jasa nasional",
      };

    case "surat_kuasa":
      return {
        powerType: "Surat Kuasa Khusus Menjual Properti & Menandatangani Akta PPAT",
        principalName: baseData.fullName,
        principalNik: baseData.nik,
        principalAddress: baseData.address,
        principalPhone: baseData.phone,
        spouseConsentName: baseData.spouseName,
        spouseConsentNik: baseData.spouseNik,
        attorneyName: "Bambang Setiawan, S.H.",
        attorneyNik: "3172098877660001",
        attorneyAddress: "Jl. Cikini Raya No. 40, Menteng, Jakarta Pusat",
        attorneyPhone: "081199882233",
        authorizedAction: "Menghadap PPAT, menandatangani Akta Jual Beli (AJB), menerima pelunasan harga, dan menyerahkan fisik tanah SHM No. 12345",
        targetPropertyOrBank: "Tanah dan Bangunan Sertifikat Hak Milik (SHM) No. 12345/Kebayoran Baru, Jakarta Selatan",
        expiryPeriod: "Berlaku selama 6 (enam) bulan terhitung sejak tanggal penandatanganan akta",
        substitutionRight: "Diberikan hak substitusi sebagian atau seluruhnya kepada pihak lain",
      };

    default:
      return {
        applicantName: baseData.fullName,
        applicantNik: baseData.nik,
        applicantAddress: baseData.address,
        applicantPhone: baseData.phone,
        applicantEmail: baseData.email,
        party1Name: baseData.fullName,
        party1Nik: baseData.nik,
      };
  }
}

// Generate official formatted Indonesian authentic deed legal text for preview & admin studio
export function generateOfficialLegalText(
  serviceCode: ServiceCode,
  refNumber: string,
  data: Record<string, any>
): string {
  const dateStr = data.agreementDate || new Date().toLocaleDateString("id-ID", { dateStyle: "full" });
  const notarisName = "DR. HENDRAWAN KARTASASMITA, S.H., M.Kn.";
  const notarisTitle = "Pejabat Pembuat Akta Tanah (PPAT) & Notaris Kota Administrasi Jakarta Selatan";
  const notarisSk = "SK Menkumham No. AHU-0019283.AH.02.01 & SK BPN No. 12/KEP-BPN/PPAT/2019";

  switch (serviceCode) {
    case "akta_jual_beli":
      return `
================================================================================
                               REPUBLIK INDONESIA
                         DAERAH KHUSUS IBUKOTA JAKARTA
                             AKTA JUAL BELI (AJB)
                               PPAT KOTA JAKARTA
================================================================================
Nomor Berkas : ${refNumber}
Nomor Akta   : AJB/${new Date().getFullYear()}/${Math.floor(100 + Math.random() * 900)}
Lembar       : Ke-1 (Satu) Minuta Akta

Pada hari ini, ${dateStr}, menghadap kepada saya, ${notarisName}, ${notarisTitle}, berkedudukan di Jakarta Selatan, berdasarkan ${notarisSk}, dengan dihadiri oleh saksi-saksi yang saya, Pejabat Pembuat Akta Tanah (PPAT), kenal dan akan disebutkan pada bagian akhir akta ini:

I. PIHAK PERTAMA (PENJUAL):
   Nama               : ${data.sellerName || "...................................."}
   NIK                : ${data.sellerNik || "...................................."}
   Alamat KTP         : ${data.sellerAddress || "...................................."}
   NPWP               : ${data.sellerNpwp || "...................................."}
   Status Perkawinan  : ${data.sellerMaritalStatus || "Menikah"}
   Persetujuan Suami/Istri: ${data.sellerSpouseName ? `Disetujui oleh ${data.sellerSpouseName} (NIK: ${data.sellerSpouseNik || "-"}) selaku pasangan sah, yang turut hadir menandatangani akta ini.` : "Bertindak mandiri / Tidak memerlukan persetujuan pasangan."}
   (Selanjutnya disebut sebagai "PIHAK PERTAMA" atau "PENJUAL")

II. PIHAK KEDUA (PEMBELI):
   Nama               : ${data.buyerName || "...................................."}
   NIK                : ${data.buyerNik || "...................................."}
   Alamat KTP         : ${data.buyerAddress || "...................................."}
   NPWP               : ${data.buyerNpwp || "...................................."}
   (Selanjutnya disebut sebagai "PIHAK KEDUA" atau "PEMBELI")

Para penghadap telah saya kenal identitasnya berdasarkan kartu tanda penduduk yang sah.
Pihak Pertama dengan ini menjual kepada Pihak Kedua, dan Pihak Kedua dengan ini membeli dari Pihak Pertama hak atas tanah dan bangunan sebagaimana diuraikan berikut:

--------------------------------------------------------------------------------
OBJEK HAK ATAS TANAH DAN BANGUNAN:
--------------------------------------------------------------------------------
- Jenis Hak & No Sertifikat : ${data.certificateType || "Hak Milik (SHM)"} ${data.certificateNumber || "No. ....."}
- Nomor Identifikasi Bidang (NIB): ${data.nib || "09.02.04.05.01234"}
- Luas Tanah                : ${data.landArea || "0"} M² (Meter Persegi)
- Luas Bangunan             : ${data.buildingArea || "0"} M²
- Letak Tanah               : ${data.location || "-"}, Kota ${data.city || "Jakarta Selatan"}, Provinsi ${data.province || "DKI Jakarta"}
- Nomor Objek Pajak (NOP)   : ${data.nopPbb || "-"} (NJOP: Rp ${Number(data.njopPrice || 0).toLocaleString("id-ID")})

--------------------------------------------------------------------------------
PASAL 1: NILAI TRANSAKSI KESEPAKATAN & CARA PEMBAYARAN
--------------------------------------------------------------------------------
Jual beli ini disepakati dengan harga Rp ${Number(data.transactionPrice || 0).toLocaleString("id-ID")} (Termasuk PPh dan BPHTB sesuai ketentuan hukum).
Pihak Kedua membayarkan harga tersebut melalui ${data.paymentMethod || "Escrow / Rekening Penampung Notaris"}. Tanda penerimaan pelunasan dinyatakan sah dengan ditandatanganinya akta ini dan berlaku sebagai kwitansi mutlak (kuitansi sah).

--------------------------------------------------------------------------------
PASAL 2: PENYERAHAN PENGUASAAN FISIK
--------------------------------------------------------------------------------
Pihak Pertama menyerahkan objek jual beli dalam keadaan kosong dari penghuni dan hak pihak ketiga lainnya selambat-lambatnya 14 (empat belas) hari kerja setelah penandatanganan akta ini.

--------------------------------------------------------------------------------
PASAL 3: JAMINAN KEABSAHAN HUKUM (BEBAS SENGKETA)
--------------------------------------------------------------------------------
Pihak Pertama menjamin sepenuhnya bahwa:
1. Tanah dan bangunan tersebut adalah hak milik sah Pihak Pertama dan tidak ada pihak lain yang turut berhak;
2. Tidak sedang dijaminkan (tidak dibebani Hak Tanggungan), tidak dalam sita jaminan peradilan, dan bebas dari sengketa perkara perdata maupun pidana;
3. PBB dan kewajiban fiskal lainnya telah dilunasi sampai dengan tahun berjalan.

--------------------------------------------------------------------------------
PASAL 4: KUASA PENDAFTARAN BALIK NAMA DI KANTOR PERTANAHAN (BPN)
--------------------------------------------------------------------------------
Para pihak memberikan kuasa mutlak yang tidak dapat ditarik kembali kepada PPAT ${notarisName} untuk mendaftarkan peralihan hak ini ke Kantor Pertanahan setempat guna penerbitan catatan balik nama atas nama Pihak Kedua (Pembeli).

Demikian Akta ini dibacakan oleh saya, PPAT, kepada para penghadap dan saksi-saksi, lalu ditandatangani serta dicap jempol (sidik jari) secara sah.
      `.trim();

    case "pendirian_badan_usaha":
      return `
================================================================================
                               REPUBLIK INDONESIA
                     AKTA PENDIRIAN PERSEROAN TERBATAS
               "${data.companyNameProposed || "PT PERUSAHAAN BARU"}"
================================================================================
Nomor Berkas : ${refNumber}
Nomor Akta   : PT/${new Date().getFullYear()}/${Math.floor(100 + Math.random() * 900)}
Notaris      : ${notarisName}

Pada hari ini, ${dateStr}, menghadap kepada saya, Notaris resmi di Jakarta Selatan:

1. TUAN ${data.founder1Name || "PENDIRI 1"}, NIK: ${data.founder1Nik || "-"}, beralamat di ${data.founder1Address || "Jakarta"}.
2. NYONYA ${data.founder2Name || "PENDIRI 2"}, NIK: ${data.founder2Nik || "-"}, beralamat di ${data.founder2Address || "Jakarta"}.

Para penghadap sepakat dan bermufakat untuk mendirikan sebuah Perseroan Terbatas dengan anggaran dasar sebagaimana tertuang dalam pasal-pasal berikut:

PASAL 1: NAMA DAN TEMPAT KEDUDUKAN
Perseroan ini bernama "${data.companyNameProposed || "PT PRIMA SOLUSI NUSANTARA"}" berkedudukan di ${data.companyDomicileCity || "Jakarta Selatan"} dengan alamat kantor di ${data.companyAddress || "-"}.

PASAL 2: MAKSUD DAN TUJUAN SERTA KEGIATAN USAHA
Maksud dan tujuan perseroan ialah berusaha dalam bidang ${data.businessSector || "Teknologi Informasi & Perdagangan Umum"} dengan kode KBLI: ${data.kbliCodes || "62019, 70209"}.

PASAL 3: MODAL PERSEROAN
1. Modal Dasar Perseroan berjumlah Rp ${Number(data.authorizedCapital || 0).toLocaleString("id-ID")} terbagi atas saham nominal Rp ${Number(data.parValuePerShare || 1000000).toLocaleString("id-ID")} per lembar.
2. Dari modal dasar tersebut telah ditempatkan dan disetor penuh 25% yakni sebesar Rp ${Number(data.paidUpCapital || 0).toLocaleString("id-ID")}.

PASAL 4: SUSUNAN DIREKSI DAN DEWAN KOMISARIS
- Direktur Utama : Tuan ${data.directorName || data.founder1Name || "-"}
- Komisaris Utama: Nyonya ${data.commissionerName || data.founder2Name || "-"}

Para pendiri memberikan kuasa kepada Notaris untuk mengajukan pengesahan Badan Hukum ke Kementerian Hukum dan HAM Republik Indonesia melalui Sistem Administrasi Hukum Umum (AHU Online).
      `.trim();

    case "akta_hibah":
      return `
================================================================================
                               REPUBLIK INDONESIA
                            AKTA HIBAH TANAH RESMI
                               PPAT KOTA JAKARTA
================================================================================
Nomor Berkas : ${refNumber}
PPAT         : ${notarisName}

Pada hari ini, ${dateStr}, menghadap saya PPAT:
PEMBERI HIBAH : ${data.grantorName || ".................."} (NIK: ${data.grantorNik || ".................."})
PENERIMA HIBAH: ${data.recipientName || ".................."} (NIK: ${data.recipientNik || ".................."})
Hubungan      : ${data.relationship || "Keluarga Kandung"}

Pemberi Hibah dengan ini melepaskan seluruh hak miliknya atas tanah ${data.certificateType || "SHM"} No. ${data.certificateNumber || "....."}, seluas ${data.landArea || "0"} m², terletak di ${data.location || "-"}, ${data.city || "Jakarta"}, secara sukarela tanpa ganti rugi uang kepada Penerima Hibah.
Pemberi Hibah menyatakan hibah ini disetujui para ahli waris dan tidak melanggar hak mutlak bagian waris (legitieme portie).

Demikian akta hibah ini dibuat di hadapan para pihak dan saksi-saksi sah.
      `.trim();

    case "hak_tanggungan":
      return `
================================================================================
                               REPUBLIK INDONESIA
                 AKTA PEMBERIAN HAK TANGGUNGAN (APHT)
                   Berdasarkan UU No. 4 Tahun 1996
================================================================================
Nomor Berkas : ${refNumber}
PPAT         : ${notarisName}

Pada hari ini, ${dateStr}:
DEBITUR (PEMBERI HT): ${data.debtorName || "-"} (NIK: ${data.debtorNik || "-"})
KREDITUR (PENERIMA HT): ${data.creditorBank || "PT Bank Mandiri (Persero) Tbk"} (${data.bankBranch || "Cabang Jakarta"})

Berdasarkan Akta Perjanjian Kredit No. ${data.creditAgreementNumber || "PK/2026/089"} tanggal ${data.creditAgreementDate || dateStr} sejumlah Rp ${Number(data.loanAmount || 0).toLocaleString("id-ID")}, Pemberi Hak Tanggungan membebankan Hak Tanggungan ${data.rankingOrder || "Peringkat I"} sebesar Rp ${Number(data.aphtAmount || 0).toLocaleString("id-ID")} atas sertifikat tanah ${data.certificateType || "SHM"} No. ${data.certificateNumber || "....."} seluas ${data.landArea || "0"} m² yang terletak di ${data.location || "-"}.

Akta ini didaftarkan secara elektronik melalui sistem HT-el Kementerian ATR/BPN RI.
      `.trim();

    case "perjanjian_kawin":
      return `
================================================================================
                               REPUBLIK INDONESIA
                           AKTA PERJANJIAN PERKAWINAN
                     (PEMISAHAN HARTA KEKAYAAN RESMI)
================================================================================
Nomor Berkas : ${refNumber}
Notaris      : ${notarisName}

Pada hari ini, ${dateStr}, menghadap saya Notaris:
PIHAK SUAMI : ${data.husbandName || "-"} (NIK: ${data.husbandNik || "-"})
PIHAK ISTRI : ${data.wifeName || "-"} (NIK: ${data.wifeNik || "-"})

Para pihak bermaksud melangsungkan perkawinan sah di hadapan ${data.kuaOrCatatanSipil || "KUA Setempat"} dan sepakat membuat perjanjian pemisahan harta kekayaan murni:
1. Tidak ada percampuran harta bersama antara Suami dan Istri baik terhadap harta bawaan maupun harta yang diperoleh selama ikatan perkawinan.
2. Hutang dan kewajiban hukum masing-masing pihak menjadi tanggung jawab pribadi masing-masing.
3. Rincian Aset Suami: ${data.husbandAssetDetails || "Sesuai daftar terlampir."}
4. Rincian Aset Istri: ${data.wifeAssetDetails || "Sesuai daftar terlampir."}

Akta ini dibuat berdasarkan Pasal 29 UU No. 1/1974 jo Putusan Mahkamah Konstitusi No. 69/PUU-XIII/2015 untuk dicatatkan pada Kantor Pencatatan Nikah.
      `.trim();

    case "surat_kuasa":
      return `
================================================================================
                               REPUBLIK INDONESIA
                             SURAT KUASA NOTARIIL
                               (AKTA OTENTIK)
================================================================================
Nomor Berkas : ${refNumber}
Notaris      : ${notarisName}

PEMBERI KUASA : ${data.principalName || "-"} (NIK: ${data.principalNik || "-"})
PENERIMA KUASA: ${data.attorneyName || "-"} (NIK: ${data.attorneyNik || "-"})

Pemberi Kuasa dengan ini memberikan kuasa penuh ${data.substitutionRight || "dengan hak substitusi"} kepada Penerima Kuasa khusus untuk:
${data.authorizedAction || "Mewakili pemberi kuasa melakukan tindakan hukum sah."}
Mengenai objek: ${data.targetPropertyOrBank || "Sesuai ketentuan permohonan."}
Masa berlaku kuasa: ${data.expiryPeriod || "Hingga urusan selesai secara tuntas."}

Surat kuasa ini tidak dapat dicabut kembali dan tidak berakhir karena sebab-sebab yang tercantum dalam Pasal 1813 KUHPerdata.
      `.trim();

    default:
      return `
================================================================================
                               REPUBLIK INDONESIA
                           NASKAH RESMI NOTARIS & PPAT
================================================================================
Layanan      : ${data.serviceTitle || serviceCode.toUpperCase()}
Nomor Berkas : ${refNumber}
Tanggal      : ${dateStr}
Pejabat      : ${notarisName} (${notarisTitle})

DATA PEMOHON / PIHAK TERKAIT:
Nama / Pihak 1 : ${data.applicantName || data.fullName || data.sellerName || data.party1Name || data.founder1Name || "-"}
NIK            : ${data.applicantNik || data.nik || data.sellerNik || data.party1Nik || "-"}
Alamat         : ${data.applicantAddress || data.address || data.sellerAddress || "-"}
Kontak         : ${data.applicantPhone || data.phone || data.sellerPhone || "-"}

RINGKASAN AKTA HUKUM:
Naskah akta otentik ini dirumuskan berdasarkan data sah yang disampaikan pemohon di hadapan Pejabat Notaris/PPAT dan memenuhi seluruh syarat keabsahan hukum materiil maupun formil sesuai peraturan perundang-undangan Republik Indonesia.
      `.trim();
  }
}

export interface FieldMeta {
  key: string;
  label: string;
  type: "text" | "number" | "currency" | "date" | "select" | "textarea";
  section: "pihak1" | "pihak2" | "objek" | "klausul" | "keuangan";
  placeholder?: string;
  helpText?: string;
  options?: string[];
  required?: boolean;
}

export const FIELD_DEFINITIONS: Record<string, FieldMeta> = {
  // PPAT Pihak 1 (Penjual / Pemberi Hak)
  sellerName: { key: "sellerName", label: "Nama Lengkap Penjual", type: "text", section: "pihak1", placeholder: "e.g. Budi Santoso", helpText: "Sesuai nama yang tercantum pada KTP & Sertifikat", required: true },
  sellerNik: { key: "sellerNik", label: "NIK Penjual (16 Digit)", type: "text", section: "pihak1", placeholder: "3171234567890001", helpText: "Nomor Induk Kependudukan terdaftar di Dukcapil", required: true },
  sellerAddress: { key: "sellerAddress", label: "Alamat Domisili KTP Penjual", type: "textarea", section: "pihak1", placeholder: "Jl. Sudirman No. 45, RT 01/RW 02, Kebayoran Baru", required: true },
  sellerPhone: { key: "sellerPhone", label: "Nomor WhatsApp / Telepon Penjual", type: "text", section: "pihak1", placeholder: "081299881122", required: true },
  sellerEmail: { key: "sellerEmail", label: "Email Penjual", type: "text", section: "pihak1", placeholder: "penjual@gmail.com" },
  sellerNpwp: { key: "sellerNpwp", label: "NPWP Penjual (16 Digit)", type: "text", section: "pihak1", placeholder: "01.234.567.8-012.000", helpText: "Wajib untuk verifikasi KSWP Ditjen Pajak" },
  sellerMaritalStatus: { key: "sellerMaritalStatus", label: "Status Perkawinan Penjual", type: "select", section: "pihak1", options: ["Belum Menikah", "Menikah (Harta Bersama)", "Menikah (Ada Perjanjian Kawin)", "Cerai Hidup", "Cerai Mati"], required: true },
  sellerSpouseName: { key: "sellerSpouseName", label: "Nama Suami / Istri (Persetujuan)", type: "text", section: "pihak1", placeholder: "Nama pasangan sah", helpText: "Wajib ikut tanda tangan persetujuan jika harta bersama" },
  sellerSpouseNik: { key: "sellerSpouseNik", label: "NIK Suami / Istri Penjual", type: "text", section: "pihak1", placeholder: "3201987654320002" },

  // PPAT Pihak 2 (Pembeli / Penerima Hak)
  buyerName: { key: "buyerName", label: "Nama Lengkap Pembeli", type: "text", section: "pihak2", placeholder: "e.g. Siti Aminah / Ahmad Fauzi", helpText: "Nama yang akan tercantum pada sertifikat balik nama", required: true },
  buyerNik: { key: "buyerNik", label: "NIK Pembeli (16 Digit)", type: "text", section: "pihak2", placeholder: "3201987654320002", required: true },
  buyerAddress: { key: "buyerAddress", label: "Alamat Domisili KTP Pembeli", type: "textarea", section: "pihak2", placeholder: "Jl. Merdeka Raya Kav. 12, Bandung", required: true },
  buyerPhone: { key: "buyerPhone", label: "Nomor WhatsApp / Telepon Pembeli", type: "text", section: "pihak2", placeholder: "081377889900", required: true },
  buyerNpwp: { key: "buyerNpwp", label: "NPWP Pembeli", type: "text", section: "pihak2", placeholder: "02.345.678.9-023.000", helpText: "Wajib untuk pembayaran BPHTB ke Bapenda" },

  // PPAT Objek Tanah & Bangunan
  certificateType: { key: "certificateType", label: "Jenis Hak Atas Tanah", type: "select", section: "objek", options: ["Hak Milik (SHM)", "Hak Guna Bangunan (HGB)", "Hak Pakai", "Hak Milik Sarusun (HMSRS)"], required: true },
  certificateNumber: { key: "certificateNumber", label: "Nomor Sertifikat Tanah", type: "text", section: "objek", placeholder: "e.g. SHM No. 12345/Kebayoran Baru", required: true },
  nib: { key: "nib", label: "Nomor Identifikasi Bidang (NIB BPN)", type: "text", section: "objek", placeholder: "09.01.05.02.04561", helpText: "Nomor bidang tanah dari peta ukur BPN" },
  landArea: { key: "landArea", label: "Luas Tanah (M²)", type: "number", section: "objek", placeholder: "250", required: true },
  buildingArea: { key: "buildingArea", label: "Luas Bangunan (M²)", type: "number", section: "objek", placeholder: "180", helpText: "Isi 0 jika berupa tanah kosong" },
  location: { key: "location", label: "Letak / Alamat Objek Tanah", type: "textarea", section: "objek", placeholder: "Jl. Brawijaya V No. 8, Kelurahan Pulo", required: true },
  city: { key: "city", label: "Kota / Kabupaten", type: "text", section: "objek", placeholder: "Jakarta Selatan", required: true },
  province: { key: "province", label: "Provinsi", type: "text", section: "objek", placeholder: "DKI Jakarta", required: true },
  nopPbb: { key: "nopPbb", label: "Nomor Objek Pajak (NOP PBB)", type: "text", section: "objek", placeholder: "31.71.050.002.015-0045.0", helpText: "Lihat lembar SPPT PBB tahun berjalan" },
  njopPrice: { key: "njopPrice", label: "Total Nilai NJOP PBB (Rp)", type: "currency", section: "keuangan", placeholder: "4.200.000.000", helpText: "Batas minimum penilaian pajak perundang-undangan" },
  transactionPrice: { key: "transactionPrice", label: "Nilai Transaksi Kesepakatan (Rp)", type: "currency", section: "keuangan", placeholder: "5.500.000.000", helpText: "Nilai riil transaksi jual beli yang disepakati", required: true },
  agreementDate: { key: "agreementDate", label: "Tanggal Pembuatan Akta", type: "date", section: "klausul", required: true },
  paymentMethod: { key: "paymentMethod", label: "Metode Pembayaran", type: "select", section: "keuangan", options: ["Escrow / Rekening Penampung Notaris", "Transfer Bank Langsung", "Kredit Pemilikan Rumah (KPR Bank)", "Tunai Bertahap"], required: true },
  downPayment: { key: "downPayment", label: "Uang Muka / DP Disetor (Rp)", type: "currency", section: "keuangan", placeholder: "1.000.000.000" },
  bankEscrow: { key: "bankEscrow", label: "Bank Escrow / KPR", type: "text", section: "keuangan", placeholder: "BCA Kantor Cabang Sudirman" },

  // Hibah
  grantorName: { key: "grantorName", label: "Nama Pemberi Hibah", type: "text", section: "pihak1", placeholder: "Budi Santoso", required: true },
  grantorNik: { key: "grantorNik", label: "NIK Pemberi Hibah", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },
  grantorAddress: { key: "grantorAddress", label: "Alamat Pemberi Hibah", type: "textarea", section: "pihak1", placeholder: "Alamat KTP", required: true },
  grantorPhone: { key: "grantorPhone", label: "Telepon Pemberi Hibah", type: "text", section: "pihak1", placeholder: "081299881122", required: true },
  grantorNpwp: { key: "grantorNpwp", label: "NPWP Pemberi Hibah", type: "text", section: "pihak1", placeholder: "01.234.567.8-012.000" },
  grantorSpouseName: { key: "grantorSpouseName", label: "Nama Suami/Istri Pemberi Hibah", type: "text", section: "pihak1", placeholder: "Nama persetujuan pasangan" },
  recipientName: { key: "recipientName", label: "Nama Penerima Hibah", type: "text", section: "pihak2", placeholder: "Nama anak/keluarga", required: true },
  recipientNik: { key: "recipientNik", label: "NIK Penerima Hibah", type: "text", section: "pihak2", placeholder: "3201987654320002", required: true },
  recipientAddress: { key: "recipientAddress", label: "Alamat Penerima Hibah", type: "textarea", section: "pihak2", placeholder: "Alamat KTP", required: true },
  relationshipToGrantor: { key: "relationshipToGrantor", label: "Hubungan Keluarga dengan Pemberi", type: "select", section: "pihak2", options: ["Anak Kandung (Garis Lurus Satu Derajat)", "Orang Tua Kandung", "Suami / Istri Sah", "Saudara Kandung"], required: true },
  heirConsentNames: { key: "heirConsentNames", label: "Pernyataan Persetujuan Seluruh Ahli Waris", type: "textarea", section: "klausul", placeholder: "Disetujui oleh seluruh anak kandung tanpa sengketa", helpText: "Menghindari gugatan hak mutlak (legitieme portie) di kemudian hari" },
  taxValuationNJKP: { key: "taxValuationNJKP", label: "Nilai Penilaian Pajak / NJKP (Rp)", type: "currency", section: "keuangan", placeholder: "2.800.000.000", helpText: "Dasar pengenaan BPHTB Hibah Wasiat/Hibah" },
  grantReasonClause: { key: "grantReasonClause", label: "Maksud & Alasan Penyerahan Hibah", type: "textarea", section: "klausul", placeholder: "Diberikan secara sukarela atas dasar kasih sayang orang tua kepada anak kandung", required: true },

  // Tukar Menukar
  party1Name: { key: "party1Name", label: "Nama Pihak Pertama", type: "text", section: "pihak1", placeholder: "Budi Santoso", required: true },
  party1Nik: { key: "party1Nik", label: "NIK Pihak Pertama", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },
  party1Address: { key: "party1Address", label: "Alamat Pihak Pertama", type: "textarea", section: "pihak1", placeholder: "Alamat domisili", required: true },
  party1Phone: { key: "party1Phone", label: "Telepon Pihak Pertama", type: "text", section: "pihak1", placeholder: "081299881122", required: true },
  party1CertType: { key: "party1CertType", label: "Jenis Hak Tanah Pihak Pertama", type: "select", section: "objek", options: ["Hak Milik (SHM)", "Hak Guna Bangunan (HGB)"], required: true },
  party1CertNumber: { key: "party1CertNumber", label: "Nomor Sertifikat Pihak Pertama", type: "text", section: "objek", placeholder: "SHM No. 1234/Kebayoran", required: true },
  party1LandArea: { key: "party1LandArea", label: "Luas Tanah Pihak Pertama (M²)", type: "number", section: "objek", placeholder: "300", required: true },
  party1Location: { key: "party1Location", label: "Lokasi Tanah Pihak Pertama", type: "text", section: "objek", placeholder: "Jakarta Selatan", required: true },
  party1EstimatedValue: { key: "party1EstimatedValue", label: "Taksiran Nilai Tanah Pihak Pertama (Rp)", type: "currency", section: "keuangan", placeholder: "4.000.000.000", required: true },

  party2Name: { key: "party2Name", label: "Nama Pihak Kedua", type: "text", section: "pihak2", placeholder: "Ahmad Fauzi", required: true },
  party2Nik: { key: "party2Nik", label: "NIK Pihak Kedua", type: "text", section: "pihak2", placeholder: "3172098765430009", required: true },
  party2Address: { key: "party2Address", label: "Alamat Pihak Kedua", type: "textarea", section: "pihak2", placeholder: "Alamat domisili", required: true },
  party2Phone: { key: "party2Phone", label: "Telepon Pihak Kedua", type: "text", section: "pihak2", placeholder: "081399887766", required: true },
  party2CertType: { key: "party2CertType", label: "Jenis Hak Tanah Pihak Kedua", type: "select", section: "objek", options: ["Hak Milik (SHM)", "Hak Guna Bangunan (HGB)"], required: true },
  party2CertNumber: { key: "party2CertNumber", label: "Nomor Sertifikat Pihak Kedua", type: "text", section: "objek", placeholder: "SHM No. 5678/Bandung", required: true },
  party2LandArea: { key: "party2LandArea", label: "Luas Tanah Pihak Kedua (M²)", type: "number", section: "objek", placeholder: "450", required: true },
  party2Location: { key: "party2Location", label: "Lokasi Tanah Pihak Kedua", type: "text", section: "objek", placeholder: "Bandung, Jawa Barat", required: true },
  party2EstimatedValue: { key: "party2EstimatedValue", label: "Taksiran Nilai Tanah Pihak Kedua (Rp)", type: "currency", section: "keuangan", placeholder: "3.500.000.000", required: true },
  compensationAmount: { key: "compensationAmount", label: "Nilai Uang Tambahan / Kompensasi (Rp)", type: "currency", section: "keuangan", placeholder: "500.000.000", helpText: "Selisih nilai yang dibayarkan salah satu pihak" },
  compensationPayer: { key: "compensationPayer", label: "Pihak yang Membayar Kompensasi", type: "select", section: "keuangan", options: ["Pihak Pertama", "Pihak Kedua", "Nihil / Imbang"] },

  // APHB (Pembagian Hak Bersama)
  heirsNamesList: { key: "heirsNamesList", label: "Daftar Seluruh Ahli Waris / Pemilik Bersama", type: "textarea", section: "pihak1", placeholder: "1. Budi Santoso (Anak 1), 2. Siti Rahma (Anak 2), 3. Dian Pratama (Anak 3)", required: true },
  originalOwnerName: { key: "originalOwnerName", label: "Nama Pewaris Asal / Pemilik Tercantum", type: "text", section: "pihak1", placeholder: "Almarhum H. Soedirman", required: true },
  deathCertificateNumber: { key: "deathCertificateNumber", label: "Nomor Akta Kematian Pewaris", type: "text", section: "pihak1", placeholder: "AK-3171-082024-0012", required: true },
  inheritanceCertificateRef: { key: "inheritanceCertificateRef", label: "Nomor Surat Keterangan Waris (SKHW)", type: "text", section: "pihak1", placeholder: "SKHW/45/Kel-Kbyr/2025", required: true },
  recipientPartyName: { key: "recipientPartyName", label: "Pihak yang Menerima Hak Penuh (Tunggal)", type: "text", section: "pihak2", placeholder: "Budi Santoso", helpText: "Ahli waris yang akan menjadi pemilik tunggal pada sertifikat", required: true },
  recipientPartyNik: { key: "recipientPartyNik", label: "NIK Pihak Penerima Hak Penuh", type: "text", section: "pihak2", placeholder: "3171234567890001", required: true },
  relinquishingPartiesList: { key: "relinquishingPartiesList", label: "Pihak-pihak yang Melepaskan Hak Bersama", type: "textarea", section: "klausul", placeholder: "Siti Rahma dan Dian Pratama melepaskan seluruh bagian haknya", required: true },
  compensationToOtherHeirs: { key: "compensationToOtherHeirs", label: "Total Uang Kompensasi Ganti Rugi (Rp)", type: "currency", section: "keuangan", placeholder: "1.200.000.000", helpText: "Uang santunan/pengganti bagian waris yang dilepaskan" },

  // Hak Tanggungan (APHT)
  creditorBankName: { key: "creditorBankName", label: "Nama Bank Kreditur (Penerima HT)", type: "text", section: "pihak1", placeholder: "PT Bank Central Asia Tbk / Bank Mandiri", required: true },
  creditorBranch: { key: "creditorBranch", label: "Kantor Cabang Bank Kreditur", type: "text", section: "pihak1", placeholder: "Kantor Cabang Sudirman", required: true },
  creditorRepName: { key: "creditorRepName", label: "Nama Pejabat Bank / Kuasa", type: "text", section: "pihak1", placeholder: "Hendro Wibowo, S.E. (Pimpinan Cabang)", required: true },
  creditorRepPosition: { key: "creditorRepPosition", label: "Jabatan Pejabat Bank", type: "text", section: "pihak1", placeholder: "Pimpinan Cabang / Legal Specialist" },
  debtorName: { key: "debtorName", label: "Nama Lengkap Debitur (Pemberi HT)", type: "text", section: "pihak2", placeholder: "Budi Santoso", required: true },
  debtorNik: { key: "debtorNik", label: "NIK Debitur", type: "text", section: "pihak2", placeholder: "3171234567890001", required: true },
  debtorAddress: { key: "debtorAddress", label: "Alamat Debitur", type: "textarea", section: "pihak2", placeholder: "Alamat domisili", required: true },
  debtorPhone: { key: "debtorPhone", label: "Telepon Debitur", type: "text", section: "pihak2", placeholder: "081299881122", required: true },
  debtorSpouseName: { key: "debtorSpouseName", label: "Nama Pasangan Persetujuan Debitur", type: "text", section: "pihak2", placeholder: "Siti Aminah (Istri sah)" },
  creditAgreementNumber: { key: "creditAgreementNumber", label: "Nomor Perjanjian Kredit (PK Bank)", type: "text", section: "klausul", placeholder: "PK/2026/08/BCA-SDR/045", required: true },
  creditAgreementDate: { key: "creditAgreementDate", label: "Tanggal Penandatanganan PK", type: "date", section: "klausul", required: true },
  creditPrincipalAmount: { key: "creditPrincipalAmount", label: "Plafon Pinjaman Pokok Kredit (Rp)", type: "currency", section: "keuangan", placeholder: "3.500.000.000", required: true },
  mortgageRank: { key: "mortgageRank", label: "Peringkat Hak Tanggungan", type: "select", section: "klausul", options: ["Peringkat Pertama (APHT I)", "Peringkat Kedua (APHT II)", "Peringkat Ketiga (APHT III)"], required: true },
  mortgageValueRp: { key: "mortgageValueRp", label: "Nilai Penjaminan Hak Tanggungan (Rp)", type: "currency", section: "keuangan", placeholder: "4.375.000.000", helpText: "Umumnya 120% - 125% dari plafon kredit bank", required: true },

  // Pendirian PT / Badan Usaha
  companyNameProposed: { key: "companyNameProposed", label: "Usulan Nama PT / Badan Usaha", type: "text", section: "objek", placeholder: "PT Inovasi Cipta Nusantara", helpText: "Wajib minimal 3 kata bahasa Indonesia sesuai PP 43/2011", required: true },
  companyType: { key: "companyType", label: "Bentuk Badan Usaha", type: "select", section: "objek", options: ["Perseroan Terbatas (PT Biasa)", "PT Perorangan (Usaha Mikro Kecil)", "Commanditaire Vennootschap (CV)", "Firma", "Persekutuan Perdata"], required: true },
  businessSector: { key: "businessSector", label: "Bidang Usaha Utama", type: "text", section: "objek", placeholder: "Teknologi Informasi, Konsultasi Manajemen & Perdagangan", required: true },
  kbliCode: { key: "kbliCode", label: "Kode KBLI 5 Digit (OSS RBA)", type: "text", section: "objek", placeholder: "62019 (Aktivitas Pemrograman Komputer Lainnya)", helpText: "Sesuai Klasifikasi Baku Lapangan Usaha BPS terbaru", required: true },
  companyAddress: { key: "companyAddress", label: "Alamat Lengkap Kantor Perseroan", type: "textarea", section: "objek", placeholder: "Gedung Cyber 2 Lantai 15, Jl. H.R. Rasuna Said Blok X-5 Kav. 13", required: true },
  companyCity: { key: "companyCity", label: "Kedudukan Kota / Kabupaten", type: "text", section: "objek", placeholder: "Jakarta Selatan", required: true },
  authorizedCapital: { key: "authorizedCapital", label: "Modal Dasar Perseroan (Rp)", type: "currency", section: "keuangan", placeholder: "1.000.000.000", required: true },
  paidUpCapital: { key: "paidUpCapital", label: "Modal Ditempatkan & Disetor (Rp)", type: "currency", section: "keuangan", placeholder: "250.000.000", helpText: "Minimal 25% dari modal dasar sesuai UU PT", required: true },
  parValuePerShare: { key: "parValuePerShare", label: "Nilai Nominal Per Saham (Rp)", type: "currency", section: "keuangan", placeholder: "1.000.000", required: true },
  founder1Name: { key: "founder1Name", label: "Nama Pendiri 1 / Direktur Utama", type: "text", section: "pihak1", placeholder: "Budi Santoso", required: true },
  founder1Nik: { key: "founder1Nik", label: "NIK Pendiri 1", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },
  founder1Shares: { key: "founder1Shares", label: "Jumlah Lembar Saham Pendiri 1", type: "number", section: "pihak1", placeholder: "150", required: true },
  founder1Position: { key: "founder1Position", label: "Jabatan Pendiri 1", type: "select", section: "pihak1", options: ["Direktur Utama", "Direktur", "Komisaris Utama", "Komisaris"], required: true },
  founder2Name: { key: "founder2Name", label: "Nama Pendiri 2 / Komisaris", type: "text", section: "pihak2", placeholder: "Siti Aminah", required: true },
  founder2Nik: { key: "founder2Nik", label: "NIK Pendiri 2", type: "text", section: "pihak2", placeholder: "3201987654320002", required: true },
  founder2Shares: { key: "founder2Shares", label: "Jumlah Lembar Saham Pendiri 2", type: "number", section: "pihak2", placeholder: "100", required: true },
  founder2Position: { key: "founder2Position", label: "Jabatan Pendiri 2", type: "select", section: "pihak2", options: ["Komisaris Utama", "Komisaris", "Direktur", "Pemegang Saham Murni"], required: true },

  // Perubahan Anggaran Dasar
  companyName: { key: "companyName", label: "Nama Perseroan yang Diubah", type: "text", section: "objek", placeholder: "PT Maju Bersama Sejahtera", required: true },
  companyAhkNumber: { key: "companyAhkNumber", label: "Nomor SK AHU Kemenkumham Terakhir", type: "text", section: "objek", placeholder: "AHU-0012345.AH.01.02.TAHUN 2023", required: true },
  companyNpwp: { key: "companyNpwp", label: "NPWP Badan Usaha", type: "text", section: "objek", placeholder: "01.999.888.7-011.000", required: true },
  rupsDate: { key: "rupsDate", label: "Tanggal Keputusan RUPS / Sirkuler", type: "date", section: "klausul", required: true },
  rupsType: { key: "rupsType", label: "Bentuk Forum Pengambilan Keputusan", type: "select", section: "klausul", options: ["RUPS Fisik Lengkap", "Keputusan Edaran Sirkuler (Circular Resolution)"], required: true },
  amendmentType: { key: "amendmentType", label: "Perubahan yang Ditetapkan", type: "select", section: "klausul", options: ["Pergantian Direksi & Komisaris", "Peningkatan Modal Dasar / Disetor", "Perubahan Bidang Usaha & KBLI", "Pemindahan Kedudukan Alamat Kantor", "Pengalihan Hak Atas Saham (Jual Beli Saham)"], required: true },
  newCapitalAmount: { key: "newCapitalAmount", label: "Struktur Modal Baru (Rp)", type: "currency", section: "keuangan", placeholder: "3.000.000.000" },
  newBoardComposition: { key: "newBoardComposition", label: "Susunan Direksi & Komisaris Baru", type: "textarea", section: "klausul", placeholder: "Direktur: Ahmad Yani, Komisaris: Budi Santoso" },
  newKbliCodes: { key: "newKbliCodes", label: "Daftar Kode KBLI Baru", type: "text", section: "klausul", placeholder: "62020, 62090, 46590" },
  newOfficeAddress: { key: "newOfficeAddress", label: "Alamat Kantor Baru", type: "textarea", section: "objek", placeholder: "Alamat kantor baru perseroan" },
  directorName: { key: "directorName", label: "Nama Direktur yang Menghadap", type: "text", section: "pihak1", placeholder: "Budi Santoso", required: true },
  directorNik: { key: "directorNik", label: "NIK Direktur yang Menghadap", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },

  // Sewa Menyewa / Perjanjian Umum
  contractSubtype: { key: "contractSubtype", label: "Bentuk Perjanjian / Kontrak", type: "select", section: "klausul", options: ["Sewa Menyewa Rumah Tinggal / Ruko", "Sewa Menyewa Gedung Kantor / Komersial", "Perjanjian Kerjasama Operasional (KSO)", "Perjanjian Pengikatan Jual Beli (PPJB)", "Perjanjian Utang Piutang"], required: true },
  lessorName: { key: "lessorName", label: "Nama Pihak Pertama (Pemberi Sewa)", type: "text", section: "pihak1", placeholder: "Budi Santoso", required: true },
  lessorNik: { key: "lessorNik", label: "NIK Pihak Pertama", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },
  lessorAddress: { key: "lessorAddress", label: "Alamat Pihak Pertama", type: "textarea", section: "pihak1", placeholder: "Alamat domisili", required: true },
  lessorPhone: { key: "lessorPhone", label: "Telepon Pihak Pertama", type: "text", section: "pihak1", placeholder: "081299881122", required: true },
  lesseeName: { key: "lesseeName", label: "Nama Pihak Kedua (Penyewa)", type: "text", section: "pihak2", placeholder: "Ahmad Fauzi", required: true },
  lesseeNik: { key: "lesseeNik", label: "NIK Pihak Kedua", type: "text", section: "pihak2", placeholder: "3172098765430009", required: true },
  lesseeAddress: { key: "lesseeAddress", label: "Alamat Pihak Kedua", type: "textarea", section: "pihak2", placeholder: "Alamat domisili", required: true },
  lesseePhone: { key: "lesseePhone", label: "Telepon Pihak Kedua", type: "text", section: "pihak2", placeholder: "081399887766", required: true },
  leasedObjectAddress: { key: "leasedObjectAddress", label: "Alamat Lengkap Objek yang Disewakan", type: "textarea", section: "objek", placeholder: "Ruko Sentra Niaga Blok B No. 12, Kel. Menteng", required: true },
  leaseDurationMonths: { key: "leaseDurationMonths", label: "Jangka Waktu Sewa (Bulan / Tahun)", type: "text", section: "klausul", placeholder: "24 Bulan (2 Tahun)", required: true },
  startDate: { key: "startDate", label: "Tanggal Mulai Sewa", type: "date", section: "klausul", required: true },
  endDate: { key: "endDate", label: "Tanggal Berakhir Sewa", type: "date", section: "klausul", required: true },
  rentalPricePerYear: { key: "rentalPricePerYear", label: "Harga Sewa Per Tahun (Rp)", type: "currency", section: "keuangan", placeholder: "150.000.000", required: true },
  totalRentalAmount: { key: "totalRentalAmount", label: "Total Nilai Sewa Keseluruhan (Rp)", type: "currency", section: "keuangan", placeholder: "300.000.000", required: true },
  securityDeposit: { key: "securityDeposit", label: "Uang Jaminan / Security Deposit (Rp)", type: "currency", section: "keuangan", placeholder: "20.000.000", helpText: "Dikembalikan saat masa sewa usai tanpa kerusakan" },
  utilityPaymentClause: { key: "utilityPaymentClause", label: "Ketentuan Listrik, Air, & IPL", type: "textarea", section: "klausul", placeholder: "Seluruh tagihan PLN, PAM, dan iuran lingkungan ditanggung sepenuhnya oleh Penyewa." },
  specialClauses: { key: "specialClauses", label: "Klausul Khusus Tambahan", type: "textarea", section: "klausul", placeholder: "Larangan mengalihkan sewa kepada pihak ketiga tanpa persetujuan tertulis." },

  // Perjanjian Kawin
  agreementSubtype: { key: "agreementSubtype", label: "Waktu Pembuatan Perjanjian Kawin", type: "select", section: "klausul", options: ["Sebelum Perkawinan Dilangsungkan (Prenuptial Agreement)", "Selama Dalam Ikatan Perkawinan (Postnuptial Agreement) - Putusan MK No. 69/2015"], required: true },
  husbandName: { key: "husbandName", label: "Nama Lengkap Calon Suami", type: "text", section: "pihak1", placeholder: "Budi Santoso, S.T.", required: true },
  husbandNik: { key: "husbandNik", label: "NIK Calon Suami", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },
  husbandBirthInfo: { key: "husbandBirthInfo", label: "Tempat, Tanggal Lahir Calon Suami", type: "text", section: "pihak1", placeholder: "Jakarta, 14 Mei 1985", required: true },
  husbandOccupation: { key: "husbandOccupation", label: "Pekerjaan Calon Suami", type: "text", section: "pihak1", placeholder: "Wiraswasta / Konsultan", required: true },
  husbandAddress: { key: "husbandAddress", label: "Alamat Domisili Calon Suami", type: "textarea", section: "pihak1", placeholder: "Alamat KTP", required: true },
  wifeName: { key: "wifeName", label: "Nama Lengkap Calon Istri", type: "text", section: "pihak2", placeholder: "Siti Aminah, S.E.", required: true },
  wifeNik: { key: "wifeNik", label: "NIK Calon Istri", type: "text", section: "pihak2", placeholder: "3201987654320002", required: true },
  wifeBirthInfo: { key: "wifeBirthInfo", label: "Tempat, Tanggal Lahir Calon Istri", type: "text", section: "pihak2", placeholder: "Bandung, 22 Agustus 1988", required: true },
  wifeOccupation: { key: "wifeOccupation", label: "Pekerjaan Calon Istri", type: "text", section: "pihak2", placeholder: "Karyawati Swasta", required: true },
  wifeAddress: { key: "wifeAddress", label: "Alamat Domisili Calon Istri", type: "textarea", section: "pihak2", placeholder: "Alamat KTP", required: true },
  marriageDateTarget: { key: "marriageDateTarget", label: "Rencana Tanggal Akad Nikah / Pemberkatan", type: "date", section: "klausul", required: true },
  kuaOrCatatanSipil: { key: "kuaOrCatatanSipil", label: "Instansi Pencatatan Perkawinan", type: "text", section: "klausul", placeholder: "KUA Kebayoran Baru / Disdukcapil Jakarta Selatan", required: true },
  husbandAssetDetails: { key: "husbandAssetDetails", label: "Daftar Aset Pribadi Bawaan Suami", type: "textarea", section: "objek", placeholder: "1. Rumah SHM No. 12345 Jakarta Selatan, 2. Tabungan Bank BCA", required: true },
  wifeAssetDetails: { key: "wifeAssetDetails", label: "Daftar Aset Pribadi Bawaan Istri", type: "textarea", section: "objek", placeholder: "1. Apartemen Pakubuwono Terrace, 2. Portofolio Saham", required: true },
  householdExpenseClauses: { key: "householdExpenseClauses", label: "Ketentuan Biaya Rumah Tangga & Utang", type: "textarea", section: "klausul", placeholder: "Biaya kehidupan rumah tangga ditanggung bersama secara proporsional. Utang pribadi tetap menjadi beban pribadi masing-masing." },

  // Waris & Wasiat
  testatorName: { key: "testatorName", label: "Nama Lengkap Pewasiat / Pewaris", type: "text", section: "pihak1", placeholder: "H. Soedirman Martodiharjo", required: true },
  testatorNik: { key: "testatorNik", label: "NIK Pewasiat", type: "text", section: "pihak1", placeholder: "3171051204550001", required: true },
  testatorBirthDate: { key: "testatorBirthDate", label: "Tempat, Tanggal Lahir Pewasiat", type: "text", section: "pihak1", placeholder: "Surakarta, 12 April 1955", required: true },
  testatorAddress: { key: "testatorAddress", label: "Alamat Domisili Pewasiat", type: "textarea", section: "pihak1", placeholder: "Jl. Hang Lekir No. 18, Kebayoran Baru", required: true },
  mentalCapacityDeclared: { key: "mentalCapacityDeclared", label: "Kondisi Kejiwaan & Kesadaran Pewasiat", type: "select", section: "pihak1", options: ["Sadar Sepenuhnya, Sehat Jasmani & Rohani", "Disertai Surat Keterangan Dokter Spesialis Jiwa"], required: true },
  heirDetails: { key: "heirDetails", label: "Daftar Nama & NIK Seluruh Ahli Waris Sah", type: "textarea", section: "pihak2", placeholder: "1. Budi Santoso (Anak Kandung - NIK 3171234567890001), 2. Siti Rahma (Anak Kandung - NIK 3171098877660002)", required: true },
  executorName: { key: "executorName", label: "Nama Pelaksana Wasiat (Eksekutor)", type: "text", section: "pihak2", placeholder: "Dr. Bambang Irawan, S.H., M.Kn." },
  executorNik: { key: "executorNik", label: "NIK Pelaksana Wasiat", type: "text", section: "pihak2", placeholder: "3171020304050009" },
  bequeathedAssets: { key: "bequeathedAssets", label: "Rincian Harta Peninggalan & Pembagian", type: "textarea", section: "objek", placeholder: "Rumah SHM No. 12345 diserahkan kepada Budi Santoso. Tabungan Bank diserahkan seimbang kepada para ahli waris.", required: true },
  specialConditions: { key: "specialConditions", label: "Ketentuan atau Syarat Khusus Wasiat", type: "textarea", section: "klausul", placeholder: "Objek tanah tidak boleh diperjualbelikan selama istri sah masih hidup." },
  previousWillRevocation: { key: "previousWillRevocation", label: "Pencabutan Surat Wasiat Terdahulu", type: "select", section: "klausul", options: ["Mencabut Seluruh Surat Wasiat yang Pernah Dibuat Sebelumnya", "Merupakan Surat Wasiat Pertama / Belum Pernah Ada Sebelumnya"], required: true },

  // Legalisasi
  legalizationType: { key: "legalizationType", label: "Jenis Pengesahan Notaris", type: "select", section: "klausul", options: ["Legalisasi (Tanda tangan di hadapan Notaris)", "Waarmerking (Pendaftaran surat di bawah tangan ke buku repertorium)", "Pencocokan Fotokopi Sesuai Asli (Legalisir)"], required: true },
  applicantName: { key: "applicantName", label: "Nama Lengkap Pemohon / Penandatangan", type: "text", section: "pihak1", placeholder: "Budi Santoso", required: true },
  applicantNik: { key: "applicantNik", label: "NIK Pemohon", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },
  applicantAddress: { key: "applicantAddress", label: "Alamat Pemohon", type: "textarea", section: "pihak1", placeholder: "Alamat domisili pemohon", required: true },
  applicantPhone: { key: "applicantPhone", label: "Nomor WhatsApp Pemohon", type: "text", section: "pihak1", placeholder: "081299881122", required: true },
  documentTitle: { key: "documentTitle", label: "Judul / Nama Dokumen yang Disahkan", type: "text", section: "objek", placeholder: "Surat Perjanjian Kerjasama Investasi / Surat Pernyataan", required: true },
  documentDate: { key: "documentDate", label: "Tanggal Dokumen Asal", type: "date", section: "objek", required: true },
  destinationAuthority: { key: "destinationAuthority", label: "Instansi / Pihak Tujuan Dokumen", type: "text", section: "klausul", placeholder: "Kedutaan Besar / Bank / Pengadilan Negeri", required: true },
  copyCount: { key: "copyCount", label: "Jumlah Lembar / Rangkap", type: "number", section: "klausul", placeholder: "3", required: true },
  purposeDescription: { key: "purposeDescription", label: "Maksud & Kepentingan Pengesahan", type: "textarea", section: "klausul", placeholder: "Pengajuan visa kerja / pendaftaran lelang resmi", required: true },

  // Surat Kuasa
  powerType: { key: "powerType", label: "Jenis Kuasa Notariil", type: "select", section: "klausul", options: ["Kuasa Khusus Menjual Tanah & Properti", "Kuasa Membebankan Hak Tanggungan (SKMHT)", "Kuasa Mengurus & Mengambil Bilyet Bank", "Kuasa Menghadiri & Mengambil Keputusan RUPS", "Kuasa Substitusi Umum"], required: true },
  principalName: { key: "principalName", label: "Nama Lengkap Pemberi Kuasa", type: "text", section: "pihak1", placeholder: "Budi Santoso", required: true },
  principalNik: { key: "principalNik", label: "NIK Pemberi Kuasa", type: "text", section: "pihak1", placeholder: "3171234567890001", required: true },
  principalAddress: { key: "principalAddress", label: "Alamat Domisili Pemberi Kuasa", type: "textarea", section: "pihak1", placeholder: "Alamat KTP", required: true },
  principalPhone: { key: "principalPhone", label: "Nomor WhatsApp Pemberi Kuasa", type: "text", section: "pihak1", placeholder: "081299881122", required: true },
  spouseConsentName: { key: "spouseConsentName", label: "Nama Suami/Istri yang Memberi Persetujuan", type: "text", section: "pihak1", placeholder: "Siti Aminah", helpText: "Wajib jika kuasa terkait pengalihan aset tanah bersama" },
  spouseConsentNik: { key: "spouseConsentNik", label: "NIK Suami/Istri Persetujuan", type: "text", section: "pihak1", placeholder: "3201987654320002" },
  attorneyName: { key: "attorneyName", label: "Nama Lengkap Penerima Kuasa", type: "text", section: "pihak2", placeholder: "Ahmad Fauzi, S.H.", required: true },
  attorneyNik: { key: "attorneyNik", label: "NIK Penerima Kuasa", type: "text", section: "pihak2", placeholder: "3172098765430009", required: true },
  attorneyAddress: { key: "attorneyAddress", label: "Alamat Domisili Penerima Kuasa", type: "textarea", section: "pihak2", placeholder: "Alamat KTP", required: true },
  attorneyPhone: { key: "attorneyPhone", label: "Nomor Telepon Penerima Kuasa", type: "text", section: "pihak2", placeholder: "081399887766", required: true },
  authorizedAction: { key: "authorizedAction", label: "Tindakan Hukum Khusus yang Dikuasakan", type: "textarea", section: "klausul", placeholder: "Menghadap PPAT, menandatangani AJB, menerima pembayaran, dan mengurus balik nama BPN.", required: true },
  targetPropertyOrBank: { key: "targetPropertyOrBank", label: "Rincian Objek Hak yang Dikuasakan", type: "textarea", section: "objek", placeholder: "Tanah & Bangunan SHM No. 12345 Kebayoran Baru, Jakarta Selatan.", required: true },
  expiryPeriod: { key: "expiryPeriod", label: "Masa Berlaku Kuasa", type: "text", section: "klausul", placeholder: "Sampai proses balik nama selesai secara tuntas", required: true },
  substitutionRight: { key: "substitutionRight", label: "Hak Substitusi (Pemberian Kuasa Lanjutan)", type: "select", section: "klausul", options: ["Dengan Hak Substitusi (Dapat Dilimpahkan)", "Tanpa Hak Substitusi (Wajib Bertindak Sendiri)"], required: true },
};

export function getFieldMeta(key: string): FieldMeta {
  if (FIELD_DEFINITIONS[key]) {
    return FIELD_DEFINITIONS[key];
  }

  // Fallback heuristic if unknown key
  const labelText = key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase())
    .trim();

  let type: "text" | "number" | "currency" | "date" | "select" | "textarea" = "text";
  if (key.toLowerCase().includes("date")) type = "date";
  else if (key.toLowerCase().includes("price") || key.toLowerCase().includes("capital") || key.toLowerCase().includes("amount") || key.toLowerCase().includes("rp") || key.toLowerCase().includes("value")) type = "currency";
  else if (key.toLowerCase().includes("area") || key.toLowerCase().includes("shares") || key.toLowerCase().includes("count")) type = "number";
  else if (key.toLowerCase().includes("address") || key.toLowerCase().includes("clause") || key.toLowerCase().includes("details") || key.toLowerCase().includes("list")) type = "textarea";

  return {
    key,
    label: labelText,
    type,
    section: "objek",
    placeholder: `Masukkan ${labelText.toLowerCase()}`,
  };
}

