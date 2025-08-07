import { useState, useReducer } from 'react'

// Reducer for complex state
const userReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_NAME':
      return { ...state, name: action.payload }
    case 'UPDATE_EMAIL':
      return { ...state, email: action.payload }
    case 'UPDATE_AGE':
      return { ...state, age: action.payload }
    case 'RESET':
      return { name: '', email: '', age: 0 }
    default:
      return state
  }
}

// Component with fragmented state (PROBLEM)
const FragmentedStateComponent = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState(0)

  console.log('Fragmented component rendered')

  return (
    <div className="expensive-component">
      <h4>Fragmented State (Problematic)</h4>
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
      </div>
      <div className="render-counter">
        Re-renders on every field change
      </div>
    </div>
  )
}

// Component with consolidated state (BETTER)
const ConsolidatedStateComponent = () => {
  const [user, dispatch] = useReducer(userReducer, {
    name: '',
    email: '',
    age: 0
  })

  console.log('Consolidated component rendered')

  return (
    <div className="optimized-component">
      <h4>Consolidated State (Optimized)</h4>
      <div>
        <input
          type="text"
          placeholder="Name"
          value={user.name}
          onChange={(e) => dispatch({ type: 'UPDATE_NAME', payload: e.target.value })}
        />
      </div>
      <div>
        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) => dispatch({ type: 'UPDATE_EMAIL', payload: e.target.value })}
        />
      </div>
      <div>
        <input
          type="number"
          placeholder="Age"
          value={user.age}
          onChange={(e) => dispatch({ type: 'UPDATE_AGE', payload: Number(e.target.value) })}
        />
      </div>
      <button className="btn" onClick={() => dispatch({ type: 'RESET' })}>
        Reset
      </button>
      <div className="render-counter optimized">
        State managed efficiently
      </div>
    </div>
  )
}

// Demonstration of local vs global state
const StateOptimizationDemo = () => {
  const [globalCounter, setGlobalCounter] = useState(0)

  return (
    <div>
      <div className="controls">
        <button className="btn" onClick={() => setGlobalCounter(globalCounter + 1)}>
          Global Counter: {globalCounter}
        </button>
        <p>This counter forces re-render of all child components</p>
      </div>

      <div className="demo-container">
        <div className="demo-box">
          <h3>Multiple useState (Inefficient)</h3>
          <p>Each field causes a separate re-render</p>
          <FragmentedStateComponent />
        </div>

        <div className="demo-box">
          <h3>useReducer (Efficient)</h3>
          <p>Consolidated state, more controlled updates</p>
          <ConsolidatedStateComponent />
        </div>
      </div>

      <div className="demo-container">
        <div className="demo-box">
          <h3>Unnecessary State in Parent</h3>
          <ComponentWithUnnecessaryState />
        </div>

        <div className="demo-box">
          <h3>Local State in Component</h3>
          <ComponentWithLocalState />
        </div>
      </div>

      <div className="code-snippet">
        {`// ❌ Problematic - multiple states
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [age, setAge] = useState(0)

// ✅ Better - consolidated state
const [user, setUser] = useState({
  name: '', email: '', age: 0
})

// ✅ Even better - useReducer for complex logic
const [user, dispatch] = useReducer(userReducer, initialState)`}
      </div>

      <p><strong>Tip:</strong> Open the console to see how many times each component re-renders. Use useReducer for complex states and keep state as close as possible to where it&apos;s used.</p>
    </div>
  )
}

// Component that maintains unnecessary state in parent
const ComponentWithUnnecessaryState = () => {
  const [parentState, setParentState] = useState(0)

  console.log('Parent with unnecessary state rendered')

  return (
    <div className="expensive-component">
      <h4>State in Parent (Problematic)</h4>
      <ChildThatDoesntNeedParentState />
      <ChildThatUsesParentState state={parentState} setState={setParentState} />
    </div>
  )
}

// Component that maintains state locally
const ComponentWithLocalState = () => {
  console.log('Parent with local state rendered')

  return (
    <div className="optimized-component">
      <h4>Local State (Optimized)</h4>
      <IndependentChild />
      <AnotherIndependentChild />
    </div>
  )
}

const ChildThatDoesntNeedParentState = () => {
  console.log('Child that doesnt need parent state rendered')
  return <div className="item">Child that doesn&apos;t need parent state</div>
}

const ChildThatUsesParentState = ({ state, setState }) => {
  console.log('Child that uses parent state rendered')
  return (
    <div className="item">
      <button className="btn" onClick={() => setState(state + 1)}>
        State: {state}
      </button>
    </div>
  )
}

const IndependentChild = () => {
  const [localState, setLocalState] = useState(0)
  console.log('Independent child 1 rendered')

  return (
    <div className="item">
      <button className="btn" onClick={() => setLocalState(localState + 1)}>
        Local State 1: {localState}
      </button>
    </div>
  )
}

const AnotherIndependentChild = () => {
  const [localState, setLocalState] = useState(0)
  console.log('Independent child 2 rendered')

  return (
    <div className="item">
      <button className="btn" onClick={() => setLocalState(localState + 1)}>
        Local State 2: {localState}
      </button>
    </div>
  )
}

export default StateOptimizationDemo
