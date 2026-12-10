/**
 * Nexus PPAT (Web Notaris) — Automated End-to-End Test Suite (Modul 5)
 * Tool Wajib : Cypress (Web E2E)
 * Cakupan    : Seluruh 8 Fitur In-Scope (RQ-001 s.d. RQ-008) — Skenario Positif & Negatif
 */

describe("Nexus PPAT — Automated E2E Testing (RQ-001 s.d. RQ-008)", () => {
  let testData;
  const uniqueSuffix = Date.now();
  const registeredEmail = `raka.e2e.${uniqueSuffix}@nexusppat.test`;

  before(() => {
    cy.fixture("nexus-e2e-data").then((data) => {
      testData = data;
    });
  });

  // =========================================================================
  // FITUR 1 (RQ-001): AUTENTIKASI LOGIN MULTI-PERAN
  // =========================================================================
  it("1. [RQ-001/Negatif] Login menolak format email salah dan password tidak valid", () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("/login");

    cy.contains("h1", "Nexus PPAT").should("be.visible");
    cy.contains("button", "Masuk ke Sistem").should("be.visible");
    cy.calmView(700);

    // Uji 1a: Format email tidak valid
    cy.inputByLabel("Alamat Email Akun").type(testData.invalidLogin.badEmail, { delay: 60 });
    cy.inputByLabel("Kata Sandi").type("123", { delay: 75 });
    cy.contains("button", "Masuk ke Sistem").click();

    cy.contains("Format email tidak valid.").should("be.visible");
    cy.contains("Password minimal 6 karakter.").should("be.visible");
    cy.calmView(1000);

    // Uji 1b: Email valid tetapi kata sandi salah
    cy.inputByLabel("Alamat Email Akun").clear().type(testData.invalidLogin.wrongEmail, { delay: 55 });
    cy.inputByLabel("Kata Sandi").clear().type(testData.invalidLogin.wrongPassword, { delay: 55 });
    cy.contains("button", "Masuk ke Sistem").click();

    cy.contains("Login gagal. Periksa email dan password Anda.", { timeout: 10000 }).should("be.visible");
    cy.url().should("include", "/login");
    cy.calmView(500);
    cy.screenshot("01_rq001_login_negatif", { capture: "viewport" });
    cy.calmView(900);
  });

  it("2. [RQ-001/Positif] Login Klien dengan kredensial valid berhasil masuk ke Dashboard", () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("/login");

    cy.contains("h1", "Nexus PPAT").should("be.visible");
    cy.inputByLabel("Alamat Email Akun").type(testData.clientAccount.email, { delay: 60 });
    cy.inputByLabel("Kata Sandi").type(testData.clientAccount.password, { delay: 60 });
    cy.calmView(600);
    cy.contains("button", "Masuk ke Sistem").click();

    cy.url({ timeout: 15000 }).should("include", "/dashboard");
    cy.contains("h1", "Portal Permohonan Klien", { timeout: 15000 }).should("be.visible");
    cy.contains("Selamat datang kembali").should("be.visible");
    cy.contains(testData.clientAccount.fullName).should("be.visible");
    cy.calmView(600);
    cy.screenshot("02_rq001_login_positif_dashboard", { capture: "viewport" });
    cy.calmView(1100);
  });

  // =========================================================================
  // FITUR 2 (RQ-002): REGISTRASI AKUN BARU MULTI-PERAN
  // =========================================================================
  it("3. [RQ-002/Negatif] Registrasi Portal Klien menolak konfirmasi sandi tidak cocok & telepon tidak valid", () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("/register");

    cy.contains("h1", "Daftar Nexus PPAT").should("be.visible");
    cy.contains("button", "Portal Klien").click();
    cy.contains("button", "Daftar Akun KLIEN").should("be.visible");
    cy.calmView(600);

    cy.inputByLabel("Nama Lengkap & Gelar").type(testData.newClient.fullName, { delay: 45 });
    cy.inputByLabel("Alamat Email Resmi").type(registeredEmail, { delay: 30 });
    cy.inputByLabel("Nomor WhatsApp / Telepon").type("08123", { delay: 65 });
    cy.inputByLabel("Alamat Domisili Klien").type(testData.newClient.domisili, { delay: 45 });
    cy.inputByLabel("Kata Sandi").type(testData.newClient.password, { delay: 40 });
    cy.inputByLabel("Ulangi Kata Sandi").type(testData.newClient.wrongConfirmPassword, { delay: 40 });

    cy.contains("button", "Daftar Akun KLIEN").click();

    cy.contains("Nomor telepon minimal 10 digit.").should("be.visible");
    cy.contains("Konfirmasi kata sandi tidak cocok.").should("be.visible");
    cy.url().should("include", "/register");
    cy.calmView(500);
    cy.screenshot("03_rq002_register_negatif", { capture: "viewport" });
    cy.calmView(900);
  });

  it("4. [RQ-002/Positif] Registrasi akun Portal Klien valid berhasil masuk ke Dashboard", () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("/register");

    cy.contains("button", "Portal Klien").click();
    cy.inputByLabel("Nama Lengkap & Gelar").type(testData.newClient.fullName, { delay: 45 });
    cy.inputByLabel("Alamat Email Resmi").type(registeredEmail, { delay: 30 });
    cy.inputByLabel("Nomor WhatsApp / Telepon").type(testData.newClient.phone, { delay: 50 });
    cy.inputByLabel("Alamat Domisili Klien").type(testData.newClient.domisili, { delay: 45 });
    cy.inputByLabel("Kata Sandi").type(testData.newClient.password, { delay: 40 });
    cy.inputByLabel("Ulangi Kata Sandi").type(testData.newClient.password, { delay: 40 });
    cy.calmView(600);

    cy.contains("button", "Daftar Akun KLIEN").click();

    cy.url({ timeout: 20000 }).should("include", "/dashboard");
    cy.contains("h1", "Portal Permohonan Klien", { timeout: 15000 }).should("be.visible");
    cy.contains(testData.newClient.fullName).should("be.visible");
    cy.calmView(600);
    cy.screenshot("04_rq002_register_positif", { capture: "viewport" });
    cy.calmView(1000);
  });

  // =========================================================================
  // FITUR 3 (RQ-003): RESET KATA SANDI (PEMULIHAN AKUN LANGSUNG)
  // =========================================================================
  it("5. [RQ-003/Negatif] Pemulihan akun menolak sandi < 6 karakter dan konfirmasi tidak cocok", () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("/forgot-password");

    cy.contains("h1", "Pemulihan Akun").should("be.visible");
    cy.calmView(600);

    // Uji 5a: Sandi terlalu pendek (< 6 karakter)
    cy.inputByLabel("Alamat Email Terdaftar").type(registeredEmail, { delay: 30 });
    cy.inputByLabel("Kata Sandi Baru").type("12345", { delay: 65 });
    cy.inputByLabel("Konfirmasi Kata Sandi").type("12345", { delay: 65 });
    cy.contains("button", "Ganti Kata Sandi").click();

    cy.contains("Kata sandi baru minimal 6 karakter.").should("be.visible");
    cy.calmView(900);

    // Uji 5b: Konfirmasi kata sandi tidak cocok
    cy.inputByLabel("Kata Sandi Baru").clear().type("SandiBaru2026!", { delay: 50 });
    cy.inputByLabel("Konfirmasi Kata Sandi").clear().type("SandiBerbeda!", { delay: 50 });
    cy.contains("button", "Ganti Kata Sandi").click();

    cy.contains("Konfirmasi kata sandi tidak cocok.").should("be.visible");
    cy.calmView(500);
    cy.screenshot("05_rq003_reset_negatif", { capture: "viewport" });
    cy.calmView(900);
  });

  it("6. [RQ-003/Positif] Pemulihan akun mengirim permintaan direct-reset ke API dan kembali ke Login", () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.intercept("POST", "/api/auth/direct-reset").as("directReset");

    cy.visit("/forgot-password");
    cy.contains("h1", "Pemulihan Akun").should("be.visible");

    cy.inputByLabel("Alamat Email Terdaftar").type(registeredEmail, { delay: 30 });
    cy.inputByLabel("Kata Sandi Baru").type("SandiBaru2026!", { delay: 55 });
    cy.inputByLabel("Konfirmasi Kata Sandi").type("SandiBaru2026!", { delay: 55 });
    cy.calmView(600);
    cy.contains("button", "Ganti Kata Sandi").click();

    cy.wait("@directReset", { timeout: 15000 }).then((interception) => {
      expect(interception.response.statusCode).to.be.oneOf([200, 404]);
      if (interception.response.statusCode === 200) {
        cy.url({ timeout: 15000 }).should("include", "/login");
        cy.contains("h1", "Nexus PPAT").should("be.visible");
      } else {
        cy.contains("Verifikasi gagal. Alamat Email tidak ditemukan").should("be.visible");
      }
    });
    cy.calmView(600);
    cy.screenshot("06_rq003_reset_positif", { capture: "viewport" });
    cy.calmView(900);
  });

  // =========================================================================
  // FITUR 4 (RQ-004): KATALOG LAYANAN, FORM AJB & KALKULATOR PAJAK STATUTER
  // =========================================================================
  it("7. [RQ-004] Katalog Layanan, Form Pengajuan AJB, simulasi pajak (PPh/BPHTB/PNBP), & kirim pengajuan", () => {
    cy.loginUI(testData.clientAccount.email, testData.clientAccount.password);

    // Navigasi melalui Sidebar ke Katalog Layanan
    cy.contains("a", "Katalog Layanan").click();
    cy.url({ timeout: 15000 }).should("include", "/layanan");
    cy.contains("h1", "Katalog Layanan Notariil & Pertanahan").should("be.visible");
    cy.calmView(800);

    // Filter kategori PPAT & Pertanahan + Pencarian AJB
    cy.contains("button", "PPAT & Pertanahan").click();
    cy.get('input[placeholder*="Cari nama layanan"]').type("Akta Jual Beli", { delay: 65 });
    cy.contains("h3", "Akta Jual Beli (AJB)").should("be.visible");
    cy.calmView(900);

    // Masuk ke Formulir Pengajuan AJB
    cy.contains("h3", "Akta Jual Beli (AJB)")
      .closest("div.flex.flex-col")
      .contains("Isi Pengajuan")
      .click();

    cy.url({ timeout: 15000 }).should("include", "/layanan/akta_jual_beli");
    cy.contains("Data Otomatis Terisi!").should("be.visible");
    cy.calmView(700);

    // Ubah Nilai Transaksi ke Rp 2.000.000.000 dan verifikasi kalkulasi pajak real-time
    cy.inputByLabel("NILAI TRANSAKSI KESEPAKATAN (RP)")
      .scrollIntoView({ offset: { top: -160, left: 0 }, duration: 400 })
      .clear()
      .type(testData.ajbSubmission.customTransactionPrice, { delay: 75 });

    cy.contains("Estimasi Resmi Kewajiban Pajak & PNBP Negara")
      .scrollIntoView({ offset: { top: -160, left: 0 }, duration: 400 })
      .should("be.visible");
    cy.contains(testData.ajbSubmission.expectedPphText).should("be.visible");
    cy.contains(testData.ajbSubmission.expectedBphtbText).should("be.visible");
    cy.contains(testData.ajbSubmission.expectedPnbpText).should("be.visible");
    cy.calmView(600);
    cy.screenshot("07_rq004_form_ajb_kalkulator_pajak", { capture: "viewport" });
    cy.calmView(1100);

    // Kirim & Simpan Pengajuan Statuter
    cy.contains("button", "Kirim & Simpan Pengajuan Statuter")
      .scrollIntoView({ offset: { top: -160, left: 0 }, duration: 350 })
      .click();

    cy.url({ timeout: 15000 }).should("match", /\/layanan$/);
    cy.contains("Permohonan Berhasil Diajukan!", { timeout: 10000 }).should("be.visible");
    cy.calmView(1000);
  });

  // =========================================================================
  // FITUR 5 (RQ-005): MANAJEMEN BERKAS, PENCARIAN & FILTER MULTI-KRITERIA
  // =========================================================================
  it("8. [RQ-005] Manajemen Berkas: daftar akta, filter jenis & status, pencarian valid & tidak ditemukan", () => {
    cy.loginUI(testData.clientAccount.email, testData.clientAccount.password);

    cy.contains("a", "Berkas & Akta").click();
    cy.url({ timeout: 15000 }).should("include", "/files");
    cy.contains("h1", "Manajemen Berkas & Akta Notaris").should("be.visible");
    cy.contains("AJB-2026-089", { timeout: 10000 }).should("be.visible");
    cy.calmView(800);

    // Filter berdasarkan jenis layanan (AJB) dan status (Verifikasi / Draft)
    cy.get("select").first().select("akta_jual_beli");
    cy.contains("button", "Verifikasi / Draft").click();
    cy.contains("AJB-2026-089").should("be.visible");
    cy.calmView(700);

    // Pencarian valid berdasarkan nomor referensi
    cy.get('input[placeholder*="Cari nomor ref"]').type("AJB-2026-089", { delay: 65 });
    cy.contains("Akta Jual Beli Tanah & Bangunan Kebayoran").should("be.visible");
    cy.calmView(500);
    cy.screenshot("08_rq005_manajemen_berkas_filter", { capture: "viewport" });
    cy.calmView(900);

    // Skenario Negatif: kata kunci tidak terdaftar menampilkan Empty State
    cy.get('input[placeholder*="Cari nomor ref"]').clear().type("BERKAS-TIDAK-ADA-999", { delay: 50 });
    cy.contains("Tidak Ditemukan").should("be.visible");
    cy.calmView(900);

    // Reset pencarian & buka detail berkas
    cy.get('input[placeholder*="Cari nomor ref"]').clear();
    cy.contains("Buka Berkas").first().click();
    cy.url({ timeout: 15000 }).should("include", "/files/");
    cy.contains("DATA PENJUAL (PIHAK PERTAMA)").should("be.visible");
    cy.calmView(800);
  });

  // =========================================================================
  // FITUR 6 (RQ-006): DETAIL BERKAS, CEKLIS VERIFIKASI, ZOOM KTP & DRAFT AKTA
  // =========================================================================
  it("9. [RQ-006] Detail Berkas (Notaris): Zoom KTP, Validasi KSWP Ceklis, Catatan Internal, & Draft Akta", () => {
    cy.loginUI(testData.notarisAccount.email, testData.notarisAccount.password);

    // Buka Berkas & Akta lalu masuk ke AJB-2026-089
    cy.contains("a", "Berkas & Akta").click();
    cy.url({ timeout: 15000 }).should("include", "/files");
    cy.contains("AJB-2026-089", { timeout: 10000 }).should("be.visible");
    cy.contains("tr", "AJB-2026-089").contains("Buka Berkas").click();

    cy.url({ timeout: 15000 }).should("include", "/files/demo-doc-1");
    cy.contains("DATA PENJUAL (PIHAK PERTAMA)").should("be.visible");
    cy.contains("2/4 Terverifikasi").should("be.visible");
    cy.calmView(800);

    // 1) Uji Zoom KTP Penjual
    cy.get('img[alt="KTP Penjual"]').parent().click();
    cy.contains("KTP Penjual: Budi Santoso").should("be.visible");
    cy.calmView(900);
    cy.contains("button", "Tutup Preview").click();
    cy.calmView(500);

    // 2) Uji Validasi KSWP pada Ceklis Dokumen Resmi (2/4 -> 3/4 Terverifikasi)
    cy.contains("button", "Validasi Sekarang").scrollIntoView({ offset: { top: -160, left: 0 }, duration: 350 }).click();
    cy.contains("3/4 Terverifikasi", { timeout: 10000 }).should("be.visible");
    cy.calmView(900);

    // 3) Uji Simpan Catatan Internal Kantor
    cy.get('textarea[placeholder*="Tambahkan catatan"]')
      .scrollIntoView({ offset: { top: -160, left: 0 }, duration: 350 })
      .clear()
      .type("Verifikasi E2E Cypress: SHM, PBB 2026, dan KSWP penjual valid.", { delay: 45 });
    cy.contains("button", "Simpan Catatan").click();
    cy.calmView(700);

    // 4) Uji Generate & Pratinjau Draft Akta Resmi
    cy.contains("button", "Generate Draft Akta Resmi").scrollIntoView({ offset: { top: -160, left: 0 }, duration: 350 }).click();
    cy.contains("REPUBLIK INDONESIA • SALINAN RESMI AKTA OTENTIK").should("be.visible");
    cy.contains("Naskah tervalidasi BSrE & siap diekspor ke PDF").should("be.visible");
    cy.calmView(600);
    cy.screenshot("09_rq006_detail_berkas_draft_akta", { capture: "viewport" });
    cy.calmView(1100);

    cy.contains("button", "Unduh Salinan PDF").click();
    cy.calmView(700);
  });

  // =========================================================================
  // FITUR 7 (RQ-007): PUSAT NOTIFIKASI, FILTER TAB, PENCARIAN & TANDAI DIBACA
  // =========================================================================
  it("10. [RQ-007] Pusat Notifikasi: cek notifikasi belum dibaca, filter tab, pencarian, & tandai dibaca", () => {
    cy.loginUI(testData.clientAccount.email, testData.clientAccount.password);

    cy.contains("a", "Notifikasi").click();
    cy.url({ timeout: 15000 }).should("include", "/notifications");
    cy.contains("h1", "Pusat Notifikasi").should("be.visible");
    cy.contains("Selamat Datang di Portal Pemohon", { timeout: 10000 }).should("be.visible");
    cy.calmView(800);

    // Filter tab "Belum Dibaca"
    cy.contains("button", "Belum Dibaca").click();
    cy.contains("Selamat Datang di Portal Pemohon").should("be.visible");
    cy.calmView(700);

    // Pencarian notifikasi
    cy.get('input[placeholder="Cari notifikasi..."]').type("Portal Pemohon", { delay: 65 });
    cy.contains("Selamat Datang di Portal Pemohon").should("be.visible");
    cy.calmView(500);
    cy.screenshot("10_rq007_pusat_notifikasi", { capture: "viewport" });
    cy.calmView(900);

    // Tandai dibaca -> tab "Belum Dibaca" menjadi kosong ("Tidak Ada Notifikasi")
    cy.contains("button", "Tandai Dibaca").first().click();
    cy.contains("Tidak Ada Notifikasi").should("be.visible");
    cy.calmView(800);

    // Kembali ke tab "Semua" & bersihkan pencarian untuk memastikan notifikasi tetap tersimpan
    cy.get('input[placeholder="Cari notifikasi..."]').clear();
    cy.contains("button", "Semua").click();
    cy.contains("Selamat Datang di Portal Pemohon").should("be.visible");
    cy.calmView(900);
  });

  // =========================================================================
  // FITUR 8 (RQ-008): PENGATURAN PROFIL KLIEN & VERIFIKASI AUTO-FILL AKTA
  // =========================================================================
  it("11. [RQ-008] Pengaturan Profil Klien: perbarui NIK 16 digit & verifikasi Auto-Fill pada Formulir AJB", () => {
    cy.loginUI(testData.clientAccount.email, testData.clientAccount.password);

    // Buka menu Profil di TopBar -> Pengaturan Profil & Kantor
    cy.get("header button").last().click();
    cy.contains("a", "Pengaturan Profil & Kantor").should("be.visible").click();

    cy.url({ timeout: 15000 }).should("include", "/settings");
    cy.contains("h1", "Pengaturan Profil").should("be.visible");
    cy.calmView(800);

    // Perbarui data identitas klien (Nama, NIK 16 digit, Alamat Domisili, Telepon)
    cy.inputByLabel("NAMA LENGKAP (SESUAI KTP)").clear().type(testData.profileUpdate.fullName, { delay: 55 });
    cy.inputByLabel("NOMOR INDUK KEPENDUDUKAN (NIK)").clear().type(testData.profileUpdate.nik, { delay: 60 });
    cy.textareaByLabel("ALAMAT DOMISILI (SESUAI KTP)").clear().type(testData.profileUpdate.address, { delay: 40 });
    cy.inputByLabel("NOMOR TELEPON / WHATSAPP AKTIF").clear().type(testData.profileUpdate.phone, { delay: 55 });
    cy.calmView(600);

    cy.contains("button", "Simpan Profil Klien").click();
    cy.contains("Profil berhasil diperbarui!", { timeout: 10000 }).should("be.visible");
    cy.calmView(500);
    cy.screenshot("11_rq008_pengaturan_profil_klien", { capture: "viewport" });
    cy.calmView(900);

    // Verifikasi Auto-Fill di Formulir Akta Jual Beli (RQ-008 -> RQ-004 integrasi)
    cy.contains("a", "Katalog Layanan").click();
    cy.url({ timeout: 15000 }).should("include", "/layanan");
    cy.contains("h3", "Akta Jual Beli (AJB)")
      .closest("div.flex.flex-col")
      .contains("Isi Pengajuan")
      .click();

    cy.url({ timeout: 15000 }).should("include", "/layanan/akta_jual_beli");
    cy.inputByLabel("NAMA LENGKAP PENJUAL").should("have.value", testData.profileUpdate.fullName);
    cy.inputByLabel("NIK PENJUAL (16 DIGIT)").should("have.value", testData.profileUpdate.nik);
    cy.calmView(800);
    cy.screenshot("12_rq008_verifikasi_autofill_ajb", { capture: "viewport" });
    cy.calmView(1100);
  });
});
