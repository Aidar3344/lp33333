
import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => Math.min(prev + 1, 15));
  };

  const decrement = () => {
    setCount(prev => Math.max(prev - 1, 0));
  };

  const incrementFive = () => {
    setCount(prev => Math.min(prev + 5, 15));
  };

  const decrementFive = () => {
    setCount(prev => Math.max(prev - 5, 0));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Счётчик: {count}</h1>

      <button onClick={increment}>+1</button>

      <button onClick={decrement}>-1</button>

      <button onClick={incrementFive}>+5</button>

      <button onClick={decrementFive}>-5</button>
    </div>
  );
}

export default App;
