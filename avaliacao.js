const catalogo = [
    { id: 1, titulo: "Matrix", ano: 1999, nota: 8.7, genero: "Ficção Científica" },
    { id: 2, titulo: "O Poderoso Chefão", ano: 1972, nota: 9.2, genero: "Drama" },
    { id: 3, titulo: "A Origem", ano: 2010, nota: 8.8, genero: "Ficção Científica" },
    { id: 4, titulo: "Interestelar", ano: 2014, nota: 8.6, genero: "Ficção Científica" },
    { id: 5, titulo: "Pulp Fiction", ano: 1994, nota: 8.9, genero: "Crime" },
  ];
 
  // Função 1: listarFilmesDeGenero
  const listarFilmesDeGenero = (genero) => {
    return catalogo.filter((filme) => filme.genero === genero);
  };
  
  // Função 2: gerarListaDeTitulos
  const gerarListaDeTitulos = (filmes) => {
    return filmes.map((filme) => filme.titulo);
  };
  
  // Função 3: gerarRelatorioDeFilmes
  const gerarRelatorioDeFilmes = (anoMinimo) => {
    return catalogo
      .filter((filme) => filme.ano >= anoMinimo)
      .map((filme) => filme.titulo);
  };
  
  // Testes no console
  console.log("Filmes de Ficção Científica:", listarFilmesDeGenero("Ficção Científica"));
  console.log("Lista de Títulos:", gerarListaDeTitulos(catalogo));
  console.log("Relatório de filmes a partir de 2000:", gerarRelatorioDeFilmes(2000));
  