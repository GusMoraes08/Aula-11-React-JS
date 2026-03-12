function Autores() {

  const autores = [
    "Machado de Assis",
    "Antoine de Saint-Exupéry",
    "J.K. Rowling",
    "J.R.R. Tolkien"
  ];

  return (
    <div>
      <h1>Lista de Autores</h1>

      <ul>
        {autores.map((autor, index) => (
          <li key={index}>{autor}</li>
        ))}
      </ul>
    </div>
  );
}

export default Autores;