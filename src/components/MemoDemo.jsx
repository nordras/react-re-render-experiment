import { useState, memo } from 'react'

let nonMemoRenderCount = 0
let memoRenderCount = 0

const NonMemoComponent = ({ value, title }) => {
  nonMemoRenderCount++

  return (
    <div className="expensive-component">
      <h4>{title}</h4>
      <p>Value: {value}</p>
      <div className="render-counter">
        Renders: {nonMemoRenderCount}
      </div>
    </div>
  )
}

const MemoComponent = memo(({ value, title }) => {
  memoRenderCount++

  return (
    <div className="optimized-component">
      <h4>{title}</h4>
      <p>Value: {value}</p>
      <div className="render-counter optimized">
        Renders: {memoRenderCount}
      </div>
    </div>
  )
})

MemoComponent.displayName = 'MemoComponent'

const MemoDemo = () => {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')

  const resetCounters = () => {
    nonMemoRenderCount = 0
    memoRenderCount = 0
    setCount(0)
  }

  return (
    <div>
      <div className="controls">
        <button className="btn" onClick={() => setCount(count + 1)}>
          Increment Count: {count}
        </button>
        <button className="btn secondary" onClick={() => setName(name === 'React' ? 'Vue' : 'React')}>
          Change Name: {name}
        </button>
        <button className="btn" onClick={resetCounters}>
          Reset Counters
        </button>
      </div>

      <div className="demo-container">
        <div className="demo-box">
          <h3>Without React.memo</h3>
          <p>Re-renders whenever the parent component updates</p>
          <NonMemoComponent value={name} title="Normal Component" />
        </div>

        <div className="demo-box">
          <h3>With React.memo</h3>
          <p>Only re-renders when props change</p>
          <MemoComponent value={name} title="Memoized Component" />
        </div>
      </div>

      <div className="code-snippet">
        {`// Without memo - always re-renders
const Component = ({ value }) => {
  return <div>{value}</div>
}

// With memo - only re-renders if props change
const Component = memo(({ value }) => {
  return <div>{value}</div>
})`}
      </div>

      <p><strong>Note:</strong> When you click &quot;Increment Count&quot;, only the component without memo re-renders. The component with memo only re-renders when &quot;Name&quot; changes.</p>
    </div>
  )
}

export default MemoDemo
