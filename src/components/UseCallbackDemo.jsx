import { useState, useCallback, memo } from 'react'

let nonMemoRenderCount = 0
let memoRenderCount = 0

const NonMemoChildComponent = ({ onAction, title }) => {
  nonMemoRenderCount++

  return (
    <div className="expensive-component">
      <h4>{title}</h4>
      <button className="btn secondary" onClick={() => onAction('Child action')}>
        Execute Action
      </button>
      <div className="render-counter">
        Renders: {nonMemoRenderCount}
      </div>
    </div>
  )
}

const MemoChildComponent = memo(({ onAction, title }) => {
  memoRenderCount++

  return (
    <div className="optimized-component">
      <h4>{title}</h4>
      <button className="btn secondary" onClick={() => onAction('Child action')}>
        Execute Action
      </button>
      <div className="render-counter optimized">
        Renders: {memoRenderCount}
      </div>
    </div>
  )
})
MemoChildComponent.displayName = 'MemoChildComponent'

let nonMemoListRenderCount = 0
let memoListRenderCount = 0

const NonMemoItemList = ({ items, onItemClick }) => {
  nonMemoListRenderCount++

  return (
    <div className="expensive-component">
      <h4>List Without Memo</h4>
      <div className="render-counter">
        List Renders: {nonMemoListRenderCount}
      </div>
      {items.map(item => (
        <div key={item.id} className="item">
          <span>{item.name}</span>
          <button className="btn" onClick={() => onItemClick(item)}>
            Click
          </button>
        </div>
      ))}
    </div>
  )
}

const MemoItemList = memo(({ items, onItemClick }) => {
  memoListRenderCount++

  return (
    <div className="optimized-component">
      <h4>List With Memo</h4>
      <div className="render-counter optimized">
        List Renders: {memoListRenderCount}
      </div>
      {items.map(item => (
        <div key={item.id} className="item">
          <span>{item.name}</span>
          <button className="btn" onClick={() => onItemClick(item)}>
            Click
          </button>
        </div>
      ))}
    </div>
  )
})
MemoItemList.displayName = 'MemoItemList'

const UseCallbackDemo = () => {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')
  const [items] = useState([
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' }
  ])

  const handleActionWithoutCallback = (message) => {
    console.log('Action without callback:', message)
  }

  const handleItemClickWithoutCallback = (item) => {
    console.log('Item clicked without callback:', item.name)
  }

  const handleActionWithCallback = useCallback((message) => {
    console.log('Action with callback:', message)
  }, [])

  const handleItemClickWithCallback = useCallback((item) => {
    console.log('Item clicked with callback:', item.name, 'Count:', count)
  }, [count])

  const resetCounters = () => {
    nonMemoRenderCount = 0
    memoRenderCount = 0
    nonMemoListRenderCount = 0
    memoListRenderCount = 0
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
          <h3>Components WITHOUT memo</h3>
          <p>Re-render always, even with useCallback</p>

          <NonMemoChildComponent
            onAction={handleActionWithCallback}
            title="Child without memo (even with useCallback)"
          />

          <NonMemoItemList
            items={items}
            onItemClick={handleItemClickWithCallback}
          />
        </div>

        <div className="demo-box">
          <h3>Components WITH memo</h3>
          <p>useCallback difference becomes visible here</p>

          <h4>❌ With function without useCallback:</h4>
          <MemoChildComponent
            onAction={handleActionWithoutCallback}
            title="Memo + non-memoized function"
          />

          <h4>✅ With memoized function:</h4>
          <MemoChildComponent
            onAction={handleActionWithCallback}
            title="Memo + useCallback"
          />

          <h4>❌ List without useCallback:</h4>
          <MemoItemList
            items={items}
            onItemClick={handleItemClickWithoutCallback}
          />

          <h4>✅ List with useCallback:</h4>
          <MemoItemList
            items={items}
            onItemClick={handleItemClickWithCallback}
          />
        </div>
      </div>

      <div className="code-snippet">
        {`// ❌ Without useCallback - even with memo, re-renders
const handleClick = (item) => {
  console.log(item.name) // New function every time
}
<MemoComponent onClick={handleClick} />

// ✅ With useCallback - memo works correctly
const handleClick = useCallback((item) => {
  console.log(item.name) // Same function
}, [])
<MemoComponent onClick={handleClick} />

// 🔍 Rule: useCallback only makes a difference with memo!`}
      </div>

      <p><strong>Note:</strong> Without memo, useCallback makes no difference. With memo, useCallback prevents unnecessary re-renders when functions don&apos;t change.</p>
    </div>
  )
}

export default UseCallbackDemo
