import { useState, memo, useCallback, useMemo } from 'react'

// Activating WDYR for these specific components
const ProblematicDebugComponent = ({ user, onUpdate, settings }) => {
  console.log('ProblematicDebugComponent rendered')

  return (
    <div className="expensive-component">
      <h4>Problematic Component</h4>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Theme: {settings.theme}</p>
      <button className="btn" onClick={() => onUpdate('new value')}>
        Update
      </button>
      <div className="render-counter">
        ⚠️ Re-renders unnecessarily
      </div>
    </div>
  )
}
ProblematicDebugComponent.whyDidYouRender = true

// Optimized component
const OptimizedDebugComponent = memo(({ user, onUpdate, settings }) => {
  console.log('OptimizedDebugComponent rendered')

  return (
    <div className="optimized-component">
      <h4>Optimized Component</h4>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Theme: {settings.theme}</p>
      <button className="btn" onClick={() => onUpdate('new value')}>
        Update
      </button>
      <div className="render-counter optimized">
        ✅ Optimized with memo
      </div>
    </div>
  )
})
OptimizedDebugComponent.displayName = 'OptimizedDebugComponent'
OptimizedDebugComponent.whyDidYouRender = true

// Component with problematic inline object
const ObjectInlineDebugComponent = memo(({ onAction }) => {
  console.log('ObjectInlineDebugComponent rendered')

  return (
    <div className="expensive-component">
      <h4>Inline Object (Problematic)</h4>
      <button className="btn" onClick={() => onAction({ type: 'click' })}>
        Action with Inline Object
      </button>
      <div className="render-counter">
        ⚠️ Re-renders due to inline object
      </div>
    </div>
  )
})
ObjectInlineDebugComponent.displayName = 'ObjectInlineDebugComponent'
ObjectInlineDebugComponent.whyDidYouRender = true

// Component with problematic inline function
const FunctionInlineDebugComponent = memo(({ onAction }) => {
  console.log('FunctionInlineDebugComponent rendered')

  return (
    <div className="expensive-component">
      <h4>Inline Function (Problematic)</h4>
      <button className="btn" onClick={() => onAction()}>
        Action with Inline Function
      </button>
      <div className="render-counter">
        ⚠️ Re-renders due to inline function
      </div>
    </div>
  )
})
FunctionInlineDebugComponent.displayName = 'FunctionInlineDebugComponent'
FunctionInlineDebugComponent.whyDidYouRender = true

// Component with problematic hooks
const HooksDebugComponent = ({ data }) => {
  console.log('HooksDebugComponent rendered')

  // ❌ Problematic: recreates object every time
  const processedData = {
    ...data,
    processed: true,
    timestamp: Date.now()
  }

  // ❌ Problematic: recreates array every time
  const filteredData = data.items.filter(item => item.active)

  return (
    <div className="expensive-component">
      <h4>Problematic Hooks</h4>
      <p>Processed: {processedData.processed ? 'Yes' : 'No'}</p>
      <p>Active items: {filteredData.length}</p>
      <div className="render-counter">
        ⚠️ Recreates objects/arrays every time
      </div>
    </div>
  )
}
HooksDebugComponent.whyDidYouRender = true

// Component with optimized hooks
const OptimizedHooksDebugComponent = ({ data }) => {
  console.log('OptimizedHooksDebugComponent rendered')

  // ✅ Optimized: memoized
  const processedData = useMemo(() => ({
    ...data,
    processed: true,
    timestamp: Date.now()
  }), [data])

  // ✅ Optimized: memoized
  const filteredData = useMemo(() =>
    data.items.filter(item => item.active),
    [data.items]
  )

  return (
    <div className="optimized-component">
      <h4>Optimized Hooks</h4>
      <p>Processed: {processedData.processed ? 'Yes' : 'No'}</p>
      <p>Active items: {filteredData.length}</p>
      <div className="render-counter optimized">
        ✅ Using useMemo correctly
      </div>
    </div>
  )
}
OptimizedHooksDebugComponent.whyDidYouRender = true

const WhyDidYouRenderDemo = () => {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState({ name: 'John', email: 'john@email.com' })
  const [settings, setSettings] = useState({ theme: 'light', notifications: true })
  const [data, setData] = useState({
    id: 1,
    items: [
      { id: 1, name: 'Item 1', active: true },
      { id: 2, name: 'Item 2', active: false },
      { id: 3, name: 'Item 3', active: true }
    ]
  })

  // ❌ Function recreated every time (problematic)
  const handleUpdateInline = (value) => {
    console.log('Update inline:', value)
  }

  // ✅ Memoized function (optimized)
  const handleUpdateMemo = useCallback((value) => {
    console.log('Update memo:', value)
  }, [])

  // ✅ Memoized function for action
  const handleActionMemo = useCallback(() => {
    console.log('Action memo')
  }, [])

  const toggleTheme = () => {
    setSettings(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }))
  }

  const updateUserName = () => {
    setUser(prev => ({
      ...prev,
      name: prev.name === 'John' ? 'Jane' : 'John'
    }))
  }

  const toggleItemActive = () => {
    setData(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === 1 ? { ...item, active: !item.active } : item
      )
    }))
  }

  return (
    <div>
      <div className="controls">
        <h3>🐛 Re-render Debug with Why Did You Render</h3>
        <p>Open the browser console to see detailed WDYR logs</p>

        <button className="btn" onClick={() => setCount(count + 1)}>
          Force Re-render: {count}
        </button>
        <button className="btn secondary" onClick={toggleTheme}>
          Toggle Theme: {settings.theme}
        </button>
        <button className="btn secondary" onClick={updateUserName}>
          Toggle Name: {user.name}
        </button>
        <button className="btn secondary" onClick={toggleItemActive}>
          Toggle Active Item
        </button>
      </div>

      <div className="demo-container">
        <div className="demo-box">
          <h3>❌ Problematic Components</h3>
          <p>These components re-render unnecessarily</p>

          <ProblematicDebugComponent
            user={user}
            onUpdate={handleUpdateInline}
            settings={settings}
          />

          <ObjectInlineDebugComponent
            onAction={(obj) => console.log('Object:', obj)}
          />

          <FunctionInlineDebugComponent
            onAction={() => console.log('Inline function')}
          />

          <HooksDebugComponent data={data} />
        </div>

        <div className="demo-box">
          <h3>✅ Optimized Components</h3>
          <p>These components only re-render when necessary</p>

          <OptimizedDebugComponent
            user={user}
            onUpdate={handleUpdateMemo}
            settings={settings}
          />

          <ObjectInlineDebugComponent
            onAction={handleActionMemo}
          />

          <FunctionInlineDebugComponent
            onAction={handleActionMemo}
          />

          <OptimizedHooksDebugComponent data={data} />
        </div>
      </div>

      <div className="section">
        <h3>🔍 How to use Why Did You Render</h3>
        <div className="code-snippet">
          {`// 1. Install the library
npm install @welldone-software/why-did-you-render

// 2. Configure (wdyr.js)
import React from 'react'
import whyDidYouRender from '@welldone-software/why-did-you-render'

whyDidYouRender(React, {
  trackAllPureComponents: true,
  trackHooks: true,
  logOnDifferentValues: true
})

// 3. Mark components for debugging
const MyComponent = () => { /* ... */ }
MyComponent.whyDidYouRender = true

// 4. Import before React
import './wdyr'
import React from 'react'`}
        </div>
      </div>

      <div className="section">
        <h3>📊 What to observe in Console</h3>
        <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
          <li><strong>🔄 Re-render logs</strong>: When and why components re-render</li>
          <li><strong>📝 Props changes</strong>: Which props changed between renders</li>
          <li><strong>🎣 Hook changes</strong>: Changes in hooks (useState, useMemo, etc.)</li>
          <li><strong>⚠️ Unnecessary re-renders</strong>: Re-renders that could be avoided</li>
          <li><strong>💡 Suggestions</strong>: Optimization tips</li>
        </ul>
      </div>

      <div className="section">
        <h3>🚨 Common Problems Detected</h3>
        <div style={{ textAlign: 'left' }}>
          <h4>1. Inline Objects and Arrays</h4>
          <p>❌ <code>{`<Component data={{name: 'test'}} />`}</code></p>
          <p>✅ <code>{`const data = useMemo(() => ({name: 'test'}), [])`}</code></p>

          <h4>2. Inline Functions</h4>
          <p>❌ <code>{`<Component onClick={() => handleClick()} />`}</code></p>
          <p>✅ <code>{`const handleClick = useCallback(() => {...}, [])`}</code></p>

          <h4>3. Unnecessary Props</h4>
          <p>❌ Passing props that don&apos;t change but aren&apos;t memoized</p>
          <p>✅ Memoize stable props or use React.memo with custom comparison</p>

          <h4>4. Hooks without Correct Dependencies</h4>
          <p>❌ <code>{`useMemo(() => expensive(), []) // incomplete dependencies`}</code></p>
          <p>✅ <code>{`useMemo(() => expensive(data), [data]) // correct dependencies`}</code></p>
        </div>
      </div>
    </div>
  )
}

export default WhyDidYouRenderDemo
