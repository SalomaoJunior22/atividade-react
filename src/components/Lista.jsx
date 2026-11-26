

function Lista(props) {
  return (
    <section className="lista">
      <h2>O que estou aprendendo</h2>

      <ul>
        {props.itens.map((item, index) => (
          <li key={index}>
            <span>✓</span> {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Lista;
