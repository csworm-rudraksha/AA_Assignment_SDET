import AutomationPage from "../pages/automationPage";
const automationPage = new AutomationPage();

describe("Form Creation and Element Interaction", () => {
  before(() => {
    cy.login();
  });

  it("should create a form, add elements, interact with them, and save", () => {
    automationPage.navigateToAutomation();

    cy.fixture("testData").then((data) => {
      automationPage.createForm(data.form.name, data.form.description);

      automationPage.verifyElementProperties(automationPage.elements.droppedTextbox(), 'Text Box', 'Type', 'Text');
      automationPage.verifyElementProperties(automationPage.elements.droppedSelectFile(), 'Select File', 'Type', 'File');

      automationPage.interactWithFormElements(data.form.formText, data.form.fileName);

      automationPage.saveFormAndVerifyUpload(data.form.fileName);
    });
  });

  after(() => {
    cy.logout();
  });
});