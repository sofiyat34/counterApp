import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="App">
    <div className="container">
      <div className="card">
      <h1>Counter App</h1>
      <h2>Built by Sophy</h2>

      <p className="counter">{count}</p>

       <div className="btn">
      <button onClick={increase} className="button">Increase</button>
      <button onClick={decrease} className="button">Decrease</button>
      <button onClick={reset} className="button">Reset</button>
      </div>
      </div>
    </div>
    </div>
  );
}

export default App;
