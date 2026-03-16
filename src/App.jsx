import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="counter-container">
        {count > 0 ? (
          <button onClick={() => setCount(count - 1)}>-</button>
        ) : (
          <div></div>
        )}
        <h1 className="count-value">{count}</h1>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    </>
  );
}

export default App;
