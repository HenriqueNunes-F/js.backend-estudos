const filmes = [
  { titulo: "Matrix", nota: 9.0, ano: 1999 },
  { titulo: "Interestelar", nota: 8.6, ano: 2014 },
  { titulo: "Parasita", nota: 8.5, ano: 2019 },
  { titulo: "Coringa", nota: 8.4, ano: 2019 },
  { titulo: "Oppenheimer", nota: 8.9, ano: 2023 },
];

const buscarPorTitulo = (titulo) => {
    return resutaldo = filmes.find((filmes) =>filmes.titulo === titulo); // encontra o primeiro item que bate com a condicao
};

const filtrarPorNota = (nota) => {
    return filmes.filter((filmes ) => filmes.nota >= nota); // filtra os itens que batem com a condicao
};

const listarTitulos = () => {
    return filmes.map((filmes) => filmes.titulo); // retorna um array com os titulos dos filmes

};

console.log(" Buscando por titulo ")
console.log(buscarPorTitulo("Matrix")); // busca por titulo find

console.log ("Filtrando por nota")
console.log(filtrarPorNota(4.0)); // filtra por nota   filter 

console.log ("Listando titulos")
console.log(listarTitulos()); // lista os titulos dos filmes    map