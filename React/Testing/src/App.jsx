import React from "react";
import Greet from "./components/Greet";
import Counter from "./components/Counter";

const App = () => {
  return (
    <div>
      <h1>React Testing</h1>
      <p>Vitest + React Testing Library</p>
      <Greet name="Bob" />
      <Counter />
    </div>
  );
};

export default App;
