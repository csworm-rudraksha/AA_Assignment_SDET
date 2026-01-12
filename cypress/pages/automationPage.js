
class AutomationPage {
  elements = {
    automationSidebar: () =>
      cy.get('a[name="automations"]', { timeout: 15000 }),

    automationHeader: () =>
      cy.contains("span", "Automation", { timeout: 15000 }),

    searchInput: () =>
      cy.get('input[placeholder="Search"]', { timeout: 10000 }),

    searchIcon: () =>
      cy.get("button.datafiltersearch-icon", { timeout: 10000 }),

    // Fixing the botResultLink element
    botResultLink: (botName) =>
      cy.get("span.rio-link__label", { timeout: 15000 }).contains(botName),

    createDropdown: () => cy.get('button[name="createOptions"]'),
    formOption: () => cy.get('button[name="create-attended-form"]'),
    formNameInput: () => cy.get('input[name="name"][placeholder="Required"]'),
    formDescriptionInput: () => cy.get('input[name="description"]'),
    createFormButton: () => cy.get('button[name="submit"][aria-label="Create & edit"]'),

    textboxComponent: () => cy.get('button[data-indent="1"][name="item-button"]').contains('Text Box'),
    selectFileComponent: () => cy.get('button[data-indent="1"][name="item-button"]').contains('Select File'),
    canvasArea: () => cy.get('.form-builder-canvas'),

    droppedTextbox: () => cy.get('.form-builder-canvas [data-component-type="TEXTBOX"]'),
    droppedSelectFile: () => cy.get('.form-builder-canvas [data-component-type="SELECT_FILE"]'),
    rightPanelTitle: () => cy.get('.properties-panel-header__title'),
    rightPanelProperty: (propertyName) => cy.contains('.property-label', propertyName).next().find('.property-value'),

    textboxInput: () => cy.get('.form-builder-canvas [data-component-type="TEXTBOX"] input'),
    fileInput: () => cy.get('.form-builder-canvas [data-component-type="SELECT_FILE"] input[type="file"]'),
    saveButton: () => cy.get('button[data-action-key="saveButton"]'),
    uploadedFileName: (fileName) => cy.contains('.file-upload-filename', fileName),
  };

  navigateToAutomation() {
    this.elements.automationSidebar().click({ force: true });
    this.elements.automationHeader().should("be.visible");
    return this;
  }

  createForm(formName, formDescription) {
    this.elements.createDropdown().should('be.visible').click();
    this.elements.formOption().should('be.visible').click();
    this.elements.formNameInput().should('be.visible').type(formName);
    this.elements.formDescriptionInput().type(formDescription);
    this.elements.createFormButton().click();
    cy.url().should('include', '/forms/'); // Verify navigation to form editor
    this.elements.textboxComponent().click(); // Click to add textbox
    this.elements.selectFileComponent().click(); // Click to add select file
    return this;
  }

  verifyElementProperties(elementSelector, expectedTitle, propertyName, expectedValue) {
    elementSelector.click();
    this.elements.rightPanelTitle().should('contain.text', expectedTitle);
    this.elements.rightPanelProperty(propertyName).should('contain.text', expectedValue);
    return this;
  }

  interactWithFormElements(text, fileName, fileType = 'application/pdf') {
    this.elements.textboxInput().type(text);
    cy.fixture(fileName, 'binary')
      .then(Cypress.Buffer.from)
      .then(fileContent => {
        this.elements.fileInput().selectFile({
          contents: fileContent,
          fileName: fileName,
          mimeType: fileType,
          lastModified: Date.now(),
        }, { force: true });
      });
    return this;
  }

  saveFormAndVerifyUpload(fileName) {
    this.elements.saveButton().click();
    this.elements.uploadedFileName(fileName).should('exist').and('be.visible');
    return this;
  }

  searchAndOpenBot(botName) {
    this.elements.searchInput().type(botName);
    this.elements.searchIcon().click();
    this.elements.botResultLink(botName).click({ force: true });
    cy.url({ timeout: 15000 }).should("include", "/files/task/");
    return this;
  }

  openAutomationBotPage(bot) {
    this.navigateToAutomation()
        .searchAndOpenBot(bot);
         cy.url({ timeout: 15000 }).should("include", "/bots/repository/private");
    return this;
  }

}

export default AutomationPage;
