import { useState } from 'react'
import MemoDemo from './components/MemoDemo'
import UseMemoDemo from './components/UseMemoDemo'
import UseCallbackDemo from './components/UseCallbackDemo'
import StateOptimizationDemo from './components/StateOptimizationDemo'
import ComponentSeparationDemo from './components/ComponentSeparationDemo'
import WhyDidYouRenderDemo from './components/WhyDidYouRenderDemo'

function App() {
  return (
    <div className="container">
      <div className="header">
        <h1>POC - Techniques to Avoid Re-renders in React</h1>
        <p>Practical demonstrations of the main optimization techniques</p>
      </div>

      <div className="section">
        <h2>1. React.memo - Component Memoization</h2>
        <MemoDemo />
      </div>

      <div className="section">
        <h2>2. useMemo - Value Memoization</h2>
        <UseMemoDemo />
      </div>

      <div className="section">
        <h2>3. useCallback - Function Memoization</h2>
        <UseCallbackDemo />
      </div>

      <div className="section">
        <h2>4. State Optimization</h2>
        <StateOptimizationDemo />
      </div>

      <div className="section">
        <h2>5. Component Separation</h2>
        <ComponentSeparationDemo />
      </div>

      <div className="section">
        <h2>6. Debug with Why Did You Render</h2>
        <WhyDidYouRenderDemo />
      </div>
    </div>
  )
}

export default App
