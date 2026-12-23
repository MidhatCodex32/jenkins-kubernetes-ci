import { useState } from 'react';
import { increment, decrement, reset } from './counter.js';

function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Jenkins CI/CD Pipeline</h1>
      <h2>React Sample Application</h2>

      <p>Developed by Syed Mujahid</p>

      <h1>{count}</h1>

      <button onClick={() => setCount(increment(count))}>
        Increment
      </button>

      <button onClick={() => setCount(decrement(count))}>
        Decrement
      </button>

      <button onClick={() => setCount(reset())}>
        Reset
      </button>

      <p>Docker | Kubernetes | Jenkins | GitHub</p>
    </main>
  );
}

export default App;