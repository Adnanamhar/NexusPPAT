// Custom Cypress commands for Nexus PPAT E2E Testing (Modul 5)

/**
 * Calm viewing pause applied strictly AFTER Cypress assertions (.should) pass,
 * so the recorded E2E demonstration video is relaxed, unhurried, and readable.
 */
Cypress.Commands.add("calmView", (ms = 1200) => {
  cy.wait(ms);
});

/**
 * Locate an input associated with its uppercase/visible label inside Nexus PPAT Input wrapper.
 */
Cypress.Commands.add("inputByLabel", (labelText) => {
  return cy.contains("label", labelText).parent().find("input").first();
});

/**
 * Locate a textarea associated with its visible label inside Nexus PPAT Textarea wrapper.
 */
Cypress.Commands.add("textareaByLabel", (labelText) => {
  return cy.contains("label", labelText).parent().find("textarea").first();
});

/**
 * Reusable login flow via real Login UI (brisk helper for post-RQ-001 scenarios).
 */
Cypress.Commands.add("loginUI", (email, password, { expectDashboard = true } = {}) => {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.visit("/login");
  cy.contains("h1", "Nexus PPAT").should("be.visible");

  cy.inputByLabel("Alamat Email Akun").clear().type(email, { delay: 15 });
  cy.inputByLabel("Kata Sandi").clear().type(password, { delay: 15 });
  cy.contains("button", "Masuk ke Sistem").click();

  if (expectDashboard) {
    cy.url({ timeout: 15000 }).should("include", "/dashboard");
    cy.contains("Selamat datang kembali", { timeout: 15000 }).should("be.visible");
  }
});

