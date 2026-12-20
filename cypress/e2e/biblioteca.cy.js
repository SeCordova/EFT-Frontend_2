describe('Lecturas para Todos: recorridos principales', () => {
  beforeEach(() => cy.visit('/'));

  it('abre el catálogo desde la portada y muestra libros disponibles', () => {
    cy.contains('a', 'Explorar catálogo').click();
    cy.contains('h1', 'Catálogo de libros').should('be.visible');
    cy.contains('El jardín de las cartas').should('be.visible');
    cy.contains('3 disponibles').should('be.visible');
  });

  it('filtra por género literario y respeta la búsqueda', () => {
    cy.contains('a', 'Catálogo').click();
    cy.get('select[aria-label="Género literario"]').select('Misterio');
    cy.contains('El misterio del faro').should('be.visible');
    cy.contains('El jardín de las cartas').should('not.exist');
    cy.get('input[aria-label="Buscar libros"]').type('faro');
    cy.contains('El misterio del faro').should('be.visible');
    cy.contains('Sombras en el puerto').should('not.exist');
  });

  it('busca por ISBN y muestra un estado sin resultados', () => {
    cy.contains('a', 'Catálogo').click();
    cy.get('input[aria-label="Buscar libros"]').type('9789561000066');
    cy.contains('Órbita lejana').should('be.visible');
    cy.get('input[aria-label="Buscar libros"]').clear().type('noexiste123');
    cy.contains('No encontramos libros').should('be.visible');
  });

  it('consulta detalles, disponibilidad y los usuarios con préstamo', () => {
    cy.contains('a', 'Catálogo').click();
    cy.contains('h3', 'El jardín de las cartas').parents('article').contains('Ver detalles').click();
    cy.contains('9789561000011').should('be.visible');
    cy.contains('Copias disponibles').should('be.visible');
    cy.contains('Camila González').should('be.visible');
    cy.contains('Devolución:').should('be.visible');
  });

  it('abre el listado de usuarios y entra al detalle de préstamos', () => {
    cy.contains('a', 'Usuarios y préstamos').first().click();
    cy.contains('h1', 'Usuarios y préstamos').should('be.visible');
    cy.contains('h2', 'Camila González').parents('article').contains('Ver préstamos').click();
    cy.contains('El jardín de las cartas').should('be.visible');
    cy.contains('ISBN:').should('be.visible');
  });

  it('regresa del detalle al catálogo y navega entre secciones', () => {
    cy.contains('a', 'Catálogo').click();
    cy.contains('h3', 'El jardín de las cartas').parents('article').contains('Ver detalles').click();
    cy.contains('Volver al catálogo').click();
    cy.contains('h1', 'Catálogo de libros').should('be.visible');
    cy.contains('a', 'Inicio').click();
    cy.contains('Cada libro tiene una historia').should('be.visible');
  });

  it('muestra cero préstamos en un libro sin préstamos vigentes', () => {
    cy.contains('a', 'Catálogo').click();
    cy.contains('h3', 'El último verano').parents('article').contains('Ver detalles').click();
    cy.contains('No hay copias de este libro prestadas').should('be.visible');
  });

  
  
  it('muestra el mensaje 404 para una ruta inexistente', () => {
    cy.contains('a', 'Catálogo').should('be.visible');

    cy.window().then((ventana) => {
    ventana.history.pushState({}, '', '/ruta-que-no-existe');
    ventana.dispatchEvent(new ventana.PopStateEvent('popstate'));
    });

    cy.location('pathname').should('eq', '/ruta-que-no-existe');
    cy.contains('h1', 'Página no encontrada').should('be.visible');
  });


});
