/// <reference types="cypress"/>
describe('testing bill app', () => {
  beforeEach(()=>{
    cy.visit('/')
  })
  it('should all elements exist', () => {
    cy.get('[data-cy=form]').should('exist');
    cy.get('[data-cy=select]').select('Hamza').should('exist')
    cy.get('[data-cy=total]').type('200')
    cy.get('[data-cy=friend]').type('80')
    cy.get('[data-cy=me]').should('have.value','120')
    cy.get('[data-cy=form]').submit();
    cy.get('[data-cy=debt-sub]').should('have.text','0-120')
  });
})