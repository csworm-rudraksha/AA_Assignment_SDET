/**
 * Author: Rudraksha Kushwaha
 * Project: Automation Anywhere SDET Assignment
 * GitHub: https://github.com/csworm-rudraksha/csworm-rudraksha-AA_Assignment_SDET.git
 * Copyright (c) 2025. All rights reserved.
 * Any reproduction without proper credit is unethical.
 */



import LoginPage from '../pages/loginPage';

describe('Login Functionality Tests', () => {
  const loginPage = new LoginPage();
  const { username, password } = Cypress.env();

  beforeEach(() => {
    loginPage.visit();
  });

  //  Login with valid credentials
  it('should login successfully with valid credentials', () => {
    loginPage
      .typeUsername(username)
      .typePassword(password)
      .clickLogin();

    cy.url({ timeout: 15000 }).should('include', '/#/home');
  });

  after(() => {
    cy.logout();
  });
});

it('login', function() {});



