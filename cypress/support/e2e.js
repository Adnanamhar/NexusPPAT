import "./commands";

// Prevent uncaught third-party or hydration errors from breaking test recordings unexpectedly
Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("Hydration") ||
    err.message.includes("NEXT_REDIRECT") ||
    err.message.includes("ResizeObserver")
  ) {
    return false;
  }
  return true;
});

