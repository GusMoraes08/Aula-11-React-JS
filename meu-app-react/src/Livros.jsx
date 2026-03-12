function Livros() {

  const livros = [
    "Dom Casmurro",
    "O Pequeno Príncipe",
    "Harry Potter",
    "Senhor dos Anéis"
  ];

  return (
    <div>
      <h1>Lista de Livros</h1>

      <ul>
        {livros.map((livro, index) => (
          <li key={index}>{livro}</li>
        ))}
      </ul>
    </div>
  );
}

export default Livros;