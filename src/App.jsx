import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Lista from "./components/Lista";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="container">
        <section className="intro">
          <span className="tag">MEU PRIMEIRO PROJETO</span>
          <h2>Aprendendo React na prática</h2>
          <p>
            Conhecendo componentes, propriedades e reutilização de código.
          </p>
        </section>

        <section className="cards">
          <Card
            titulo="Componentes"
            descricao="Aprendendo a dividir uma aplicação em partes reutilizáveis."
          />

          <Card
            titulo="Props"
            descricao="Enviando informações entre diferentes componentes."
          />

          <Card
            titulo="JSX"
            descricao="Misturando JavaScript e elementos visuais."
          />
        </section>

        <Lista
          itens={[
            "Aprender React",
            "Criar componentes funcionais",
            "Entender Props",
            "Trabalhar com JSX"
          ]}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
