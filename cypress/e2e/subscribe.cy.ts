
describe("Newsletter Subscribe Form", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000")
  })

  it("allows users to subscribe to the email list", () => {
      cy.get('#email-address').type("tos@gmail.com")
         cy.contains('button', 'Subscribe').should('be.visible').click();
    
  })
})