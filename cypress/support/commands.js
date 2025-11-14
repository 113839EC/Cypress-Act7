Cypress.Commands.add('fillRegisterForm', (data) => {
  // Inputs básicos
  cy.get("[data-cy='input-nombres']").should("be.visible").type(data.nombre);
  cy.get("[data-cy='input-apellido']").type(data.apellido);
  cy.get("[data-cy='input-dni']").type(data.dni);
  cy.get("[data-cy='input-email']").type(data.email);
  cy.get("[data-cy='input-confirmar-email']").type(data.email);
  cy.get("[data-cy='input-telefono']").type(data.telefono);

  // Select provincia y localidad
  cy.get("[data-cy='select-provincia']").click();
  cy.contains(data.provincia).click();

  cy.get("[data-cy='select-localidad']").click().type(data.localidad, { force: true });
  cy.contains(data.localidad).click();

  // Contraseña
  cy.get("[data-cy='input-password']").type(data.password);
  cy.get("[data-cy='input-repetir-password']").type(data.password);

  // Fecha segmentada (día/mes/año)
  cy.get("[data-slot='input-field'] [data-type='day']").clear().type(data.fechaNacimiento.day);
  cy.get("[data-slot='input-field'] [data-type='month']").clear().type(data.fechaNacimiento.month);
  cy.get("[data-slot='input-field'] [data-type='year']").clear().type(data.fechaNacimiento.year);
});

