describe("Home page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000")
  })

  context("Hero section", () => {
    it("the h1 contains the correct text", () => {
      cy.get("[data-test='hero-heading']").contains("Testing Next.js Applications with Cypress")
    })

    it("the features on the homepage are correct", () => {
      cy.get("dt").eq(0).contains("4 Courses")
      cy.get("dt").eq(1).contains("25+ Lessons")
      cy.get("dt").eq(2).contains("Free and Open Source")
    })
  })

  context("Courses section", () => {
    it("Course: Testing Your First Next.js Application", () => {
      cy.get('[data-test="course-title"]').contains("Testing Your First Next.js Application")
    .parent() 
    .find("a") 
    .contains("Get started")
    })

    it("Course: Testing Foundations", () => {
      cy.get('[data-test="course-title"]').contains("Testing Foundations")
    .parent() 
    .find("a") 
    .contains("Get started")
    })

    it("Course: Cypress Fundamentals", () => {
      cy.get('[data-test="course-title"]').contains("Cypress Fundamentals ")
    .parent().find("a").contains("Get started")
    })
  })
})