import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(prevCount => prevCount + 1)
  }

  const decrement = () => {
    if (count > 0) {
      setCount(prevCount => prevCount - 1)
    }
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <div className="container">
      <div className="counter-card" id="counter-card">
        <h1 className="title">Counter App</h1>
        <p className="description">Mastering <code>useState</code> Basics</p>
        
        <div className="count-display" id="count-display">
          {count}
        </div>

        <div className="controls">
          <button 
            id="decrement-btn"
            className="btn btn-decrement" 
            onClick={decrement}
            disabled={count === 0}
          >
            -
          </button>
          
          <button 
            id="reset-btn"
            className="btn btn-reset" 
            onClick={reset}
          >
            Reset
          </button>
          
          <button 
            id="increment-btn"
            className="btn btn-increment" 
            onClick={increment}
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
