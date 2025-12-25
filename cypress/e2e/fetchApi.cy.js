describe('Api fetching', () => {
  it('fetches real users from API and displays them', () => {
    cy.visit('/users');

    cy.intercept('GET', 'https://jsonplaceholder.typicode.com/users').as('getUsers');

    cy.wait('@getUsers').then((interception) => {
      const users = interception.response.body;
      console.log('Users from API:', users);
      
      cy.get('ul li').should('have.length', users.length);
      cy.get('ul li').first().should('contain.text', users[0].name);
      cy.get('ul li').last().should('contain.text', users[users.length - 1].name);
    });
  });
});
