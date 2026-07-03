import { useState } from 'react'
import Navbar from './components/Navbar'
import './App.css'

 function App() {

  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount((c) => c + 1)
  }

  const handleDecrement = () => {
    setCount((c) => Math.max(0, c - 1))
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <div className="counter-app min-h-screen">
      <Navbar />

      <div className="flex items-center justify-center p-6">
        <div className="counter-card w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="counter-title text-xl font-semibold text-gray-900 mb-4">
            Counter Application
          </h1>

          <div className="counter-value text-4xl font-bold text-gray-900 mb-2">
            {count}
          </div>
          <div className="counter-subtitle text-sm text-gray-600 mb-4">
            Current count • {count === 0 ? 'warm-up mode' : 'running'}
          </div>

          {count === 0 ? (
            <div className="counter-message counter-message--warning mb-4">
              Minimum limit reached
            </div>
          ) : (
            <div className="counter-message counter-message--normal mb-4">
              You can decrement further.
            </div>
          )}

          <div className="counter-buttons grid grid-cols-3 gap-3">
            <button
              type="button"
              className="counter-btn counter-btn--primary"
              onClick={handleIncrement}
            >
              Increment
            </button>

            <button
              type="button"
              className="counter-btn counter-btn--secondary"
              onClick={handleDecrement}
              disabled={count === 0}
            >
              Decrement
            </button>

            <button
              type="button"
              className="counter-btn counter-btn--reset"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


export default App