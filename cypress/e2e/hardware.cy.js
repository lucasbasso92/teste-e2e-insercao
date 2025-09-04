describe('Login no Dragon Ball Forums (via pop-up)', () => {
  
  const usuario = 'gotendafavela'
  const senhaCorreta = 'Senac@2025!!'
  const senhaErrada = 'SenhaErrada123'
  const usuarioErrado = 'emailerrado@teste.com'

  beforeEach(() => {
    cy.visit('https://dragonballforums.com/')
  })

  it('✅ Login com sucesso', () => {
    cy.contains('Log in').click()

    cy.get('form[action="/login/login"]').should('be.visible')

    cy.get('input[name="login"]').type(usuario)
    cy.get('#ctrl_loginWidget_password').type(senhaCorreta)
    cy.get('button.button--icon--login[type="submit"]').eq(0).click()

    // cy.get('form[action="/login/login"]').within(() => {
    //   
    // })

    cy.contains(usuario).should('exist')
  })

//   it('❌ Login com senha errada', () => {
//     cy.contains('Log in').click()

//     cy.get('form[action="/login/login"]').should('be.visible')

//     cy.get('input[name="login"]').type(usuario)
//     cy.get('input[name="password"]').type(senhaErrada)

//     cy.get('form[action="/login/login"]').within(() => {
//       cy.get('button.button--icon--login').click()
//     })

//     cy.contains('The password you entered is incorrect').should('exist')
//   })

//   it('❌ Login com nome errado', () => {
//     cy.contains('Log in').click()

//     cy.get('form[action="/login/login"]').should('be.visible')

//     cy.get('input[name="login"]').type(usuarioErrado)
//     cy.get('input[name="password"]').type(senhaCorreta)

//     cy.get('form[action="/login/login"]').within(() => {
//       cy.get('button.button--icon--login').click()
//     })

//     cy.contains('No account found with that name').should('exist')
//   })

})
