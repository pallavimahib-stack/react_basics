import { Profiler } from 'react'
import './App.css'
import ProductList from './components/ProductList'

function App() {
  const onRender = (id, phase, actualDuration, baseDuration, startTime, commitTime) => {
    console.log(`[Profiler] ${id} - ${phase}: Actual: ${actualDuration.toFixed(2)}ms, Base: ${baseDuration.toFixed(2)}ms`);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>React Performance Optimization Demo</h1>
      </header>
      <main>
        <Profiler id="ProductList" onRender={onRender}>
          <ProductList />
        </Profiler>
      </main>
    </div>
  )
}

export default App
