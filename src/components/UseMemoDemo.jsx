import { useState, useMemo } from 'react'

let withoutMemoCalculations = 0
let withMemoCalculations = 0

const expensiveCalculation = (num, type) => {
  if (type === 'without') {
    withoutMemoCalculations++
    console.log(`Calculation WITHOUT useMemo #${withoutMemoCalculations}`)
  } else {
    withMemoCalculations++
    console.log(`Calculation WITH useMemo #${withMemoCalculations}`)
  }

  let result = 0
  for (let i = 0; i < 1000000; i++) {
    result += num * i
  }
  return result
}

const ExpensiveComponentWithoutMemo = ({ count, name }) => {
  const expensiveValue = expensiveCalculation(count, 'without')

  return (
    <div className="expensive-component">
      <h4>Without useMemo</h4>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <p>Result: {expensiveValue}</p>
      <div className="render-counter">
        Calculations executed: {withoutMemoCalculations}
      </div>
      <small>Calculates every time the component re-renders</small>
    </div>
  )
}

const ExpensiveComponentWithMemo = ({ count, name }) => {
  const expensiveValue = useMemo(() => {
    return expensiveCalculation(count, 'with')
  }, [count])

  const complexList = useMemo(() => {
    console.log('Generating complex list...')
    return Array.from({ length: 100 }, (_, i) => ({
      id: i,
      value: Math.random() * count,
      label: `Item ${i}`
    }))
  }, [count])

  return (
    <div className="optimized-component">
      <h4>With useMemo</h4>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <p>Result: {expensiveValue}</p>
      <p>List with {complexList.length} items</p>
      <div className="render-counter optimized">
        Calculations executed: {withMemoCalculations}
      </div>
      <small>Only calculates when count changes</small>
    </div>
  )
}

const UseMemoDemo = () => {
  const [count, setCount] = useState(1)
  const [name, setName] = useState('React')

  const resetCounters = () => {
    withoutMemoCalculations = 0
    withMemoCalculations = 0
    setCount(1)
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
          <h3>Without useMemo</h3>
          <p>Calculates every time the component re-renders</p>
          <ExpensiveComponentWithoutMemo count={count} name={name} />
        </div>

        <div className="demo-box">
          <h3>With useMemo</h3>
          <p>Only calculates when the dependency (count) changes</p>
          <ExpensiveComponentWithMemo count={count} name={name} />
        </div>
      </div>

      <div className="code-snippet">
        {`// Without useMemo - executes every time
const expensiveValue = expensiveCalculation(count)

// With useMemo - only executes when count changes
const expensiveValue = useMemo(() => {
  return expensiveCalculation(count)
}, [count])

// Complex memoized list
const complexList = useMemo(() => {
  return Array.from({ length: 1000 }, (_, i) => ({
    id: i,
    value: Math.random() * count
  }))
}, [count])`}
      </div>

      <p><strong>Test:</strong> Click on Change Name and see in the console. Without useMemo, the calculation executes even when count does not change. With useMemo, it only executes when count changes.</p>
    </div>
  )
}

export default UseMemoDemo
