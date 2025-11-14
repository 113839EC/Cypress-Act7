describe("Registro de usuario", () => {

  beforeEach(() => {

    cy.intercept('GET', '/api/backend/auth/session', { statusCode: 200, body: {} });

    cy.visit('/auth/registerUser', { failOnStatusCode: false });
  });

  it("Registro exitoso", () => {
    cy.fixture('register.ok.json').then((user) => {
      cy.fillRegisterForm(user);
      cy.get("[data-cy='btn-registrarse']").should("be.visible").click();

      cy.contains("Usuario registrado con éxito").should("be.visible");
      cy.url().should("include", "/auth/login");
    });
  });

  it("Registro con datos inválidos", () => {
    cy.fixture('register.bad.json').then((user) => {
      cy.fillRegisterForm(user);
      cy.get("[data-cy='btn-registrarse']").should("be.visible").click();

      cy.contains("Debe completar los campos obligatorios").should("be.visible");
    });
  });
});





