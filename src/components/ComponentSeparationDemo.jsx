import { useState } from 'react'

let monolithicRenderCount = 0
let userInfoRenderCount = 0
let settingsRenderCount = 0
let postsRenderCount = 0
let commentsRenderCount = 0

const MonolithicComponent = () => {
  const [userInfo, setUserInfo] = useState({ name: '', email: '' })
  const [settings, setSettings] = useState({ theme: 'light', notifications: true })
  const [posts, setPosts] = useState([])
  const [comments, setComments] = useState([])

  monolithicRenderCount++
  console.log('Monolithic component rendered')

  const addPost = () => {
    setPosts([...posts, { id: Date.now(), title: `Post ${posts.length + 1}` }])
  }

  const addComment = () => {
    setComments([...comments, { id: Date.now(), text: `Comment ${comments.length + 1}` }])
  }

  const updateUserName = (name) => {
    setUserInfo({ ...userInfo, name })
  }

  const toggleTheme = () => {
    setSettings({ ...settings, theme: settings.theme === 'light' ? 'dark' : 'light' })
  }

  return (
    <div className="expensive-component">
      <h4>Monolithic Component</h4>
      <div className="render-counter">
        Re-renders: {monolithicRenderCount}
      </div>

      <div>
        <h5>User Info</h5>
        <input
          type="text"
          placeholder="Name"
          value={userInfo.name}
          onChange={(e) => updateUserName(e.target.value)}
        />
        <p>Name: {userInfo.name}</p>
      </div>

      <div>
        <h5>Settings</h5>
        <button className="btn" onClick={toggleTheme}>
          Theme: {settings.theme}
        </button>
      </div>

      <div>
        <h5>Posts ({posts.length})</h5>
        <button className="btn" onClick={addPost}>Add Post</button>
        {posts.map(post => (
          <div key={post.id} className="item">{post.title}</div>
        ))}
      </div>

      <div>
        <h5>Comments ({comments.length})</h5>
        <button className="btn" onClick={addComment}>Add Comment</button>
        {comments.map(comment => (
          <div key={comment.id} className="item">{comment.text}</div>
        ))}
      </div>
    </div>
  )
}

// Separated components (SOLUTION)
const UserInfoComponent = () => {
  const [userInfo, setUserInfo] = useState({ name: '', email: '' })

  userInfoRenderCount++
  console.log('UserInfo component rendered')

  return (
    <div className="optimized-component">
      <h5>User Info (Separated)</h5>
      <input
        type="text"
        placeholder="Name"
        value={userInfo.name}
        onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
      />
      <p>Name: {userInfo.name}</p>
      <div className="render-counter optimized">
        Re-renders: {userInfoRenderCount}
      </div>
    </div>
  )
}

const SettingsComponent = () => {
  const [settings, setSettings] = useState({ theme: 'light', notifications: true })

  settingsRenderCount++
  console.log('Settings component rendered')

  const toggleTheme = () => {
    setSettings({ ...settings, theme: settings.theme === 'light' ? 'dark' : 'light' })
  }

  return (
    <div className="optimized-component">
      <h5>Settings (Separated)</h5>
      <button className="btn" onClick={toggleTheme}>
        Theme: {settings.theme}
      </button>
      <div className="render-counter optimized">
        Re-renders: {settingsRenderCount}
      </div>
    </div>
  )
}

const PostsComponent = () => {
  const [posts, setPosts] = useState([])

  postsRenderCount++
  console.log('Posts component rendered')

  const addPost = () => {
    setPosts([...posts, { id: Date.now(), title: `Post ${posts.length + 1}` }])
  }

  return (
    <div className="optimized-component">
      <h5>Posts (Separated) - {posts.length}</h5>
      <button className="btn" onClick={addPost}>Add Post</button>
      {posts.map(post => (
        <div key={post.id} className="item">{post.title}</div>
      ))}
      <div className="render-counter optimized">
        Re-renders: {postsRenderCount}
      </div>
    </div>
  )
}

const CommentsComponent = () => {
  const [comments, setComments] = useState([])

  commentsRenderCount++
  console.log('Comments component rendered')

  const addComment = () => {
    setComments([...comments, { id: Date.now(), text: `Comment ${comments.length + 1}` }])
  }

  return (
    <div className="optimized-component">
      <h5>Comments (Separated) - {comments.length}</h5>
      <button className="btn" onClick={addComment}>Add Comment</button>
      {comments.map(comment => (
        <div key={comment.id} className="item">{comment.text}</div>
      ))}
      <div className="render-counter optimized">
        Re-renders: {commentsRenderCount}
      </div>
    </div>
  )
}

// Demonstration of composition vs inheritance
const ComponentSeparationDemo = () => {
  const [globalState, setGlobalState] = useState(0)

  const resetCounters = () => {
    monolithicRenderCount = 0
    userInfoRenderCount = 0
    settingsRenderCount = 0
    postsRenderCount = 0
    commentsRenderCount = 0
    setGlobalState(0)
  }

  return (
    <div>
      <div className="controls">
        <button className="btn" onClick={() => setGlobalState(globalState + 1)}>
          Force Global Re-render: {globalState}
        </button>
        <button className="btn secondary" onClick={resetCounters}>
          Reset Counters
        </button>
        <p>The global button only forces re-render of the parent component. Compare the counters!</p>
      </div>

      <div className="demo-container">
        <div className="demo-box">
          <h3>Monolithic Component</h3>
          <p>Everything in one component - any change affects everything</p>
          <MonolithicComponent />
        </div>

        <div className="demo-box">
          <h3>Separated Components</h3>
          <p>Each responsibility in its own component</p>
          <div>
            <UserInfoComponent />
            <SettingsComponent />
            <PostsComponent />
            <CommentsComponent />
          </div>
        </div>
      </div>

      <div className="demo-container">
        <div className="demo-box">
          <h3>Composition with Children</h3>
          <CompositionExample />
        </div>

        <div className="demo-box">
          <h3>Slots Pattern</h3>
          <SlotsExample />
        </div>
      </div>

      <div className="code-snippet">
        {`// ❌ Problematic - everything in one component
const MonolithicComponent = () => {
  const [userInfo, setUserInfo] = useState({})
  const [settings, setSettings] = useState({})
  const [posts, setPosts] = useState([])
  // Any change re-renders everything
  return (
    <div>
      {/* all JSX here */}
    </div>
  )
}

// ✅ Better - separation of responsibilities
const UserProfile = () => {
  return (
    <div>
      <UserInfoComponent />
      <SettingsComponent />
      <PostsComponent />
    </div>
  )
}

// ✅ Even better - composition
const Layout = ({ children }) => {
  return <div className="layout">{children}</div>
}

<Layout>
  <UserInfoComponent />
  <SettingsComponent />
</Layout>`}
      </div>

      <p><strong>Note:</strong> In the console, see how separated components only re-render when necessary. Separation allows more granular optimizations.</p>
    </div>
  )
}

// Example of composition with children
const CompositionExample = () => {
  const [parentState, setParentState] = useState(0)

  return (
    <div>
      <h4>Using Children Props</h4>
      <button className="btn" onClick={() => setParentState(parentState + 1)}>
        Parent State: {parentState}
      </button>

      <Container>
        <StableChild />
        <AnotherStableChild />
      </Container>
    </div>
  )
}

const Container = ({ children }) => {
  console.log('Container rendered')
  return (
    <div className="optimized-component">
      <h5>Container</h5>
      {children}
    </div>
  )
}

const StableChild = () => {
  console.log('Stable child rendered')
  return <div className="item">Stable child via children</div>
}

const AnotherStableChild = () => {
  console.log('Another stable child rendered')
  return <div className="item">Another stable child</div>
}

// Example of slots pattern
const SlotsExample = () => {
  const [slotState, setSlotState] = useState(0)

  const header = <div className="item">Header Slot</div>
  const content = <div className="item">Content Slot</div>
  const footer = <div className="item">Footer Slot</div>

  return (
    <div>
      <h4>Slots Pattern</h4>
      <button className="btn" onClick={() => setSlotState(slotState + 1)}>
        Slot State: {slotState}
      </button>

      <SlotContainer
        header={header}
        content={content}
        footer={footer}
      />
    </div>
  )
}

const SlotContainer = ({ header, content, footer }) => {
  console.log('Slot container rendered')

  return (
    <div className="optimized-component">
      <h5>Slot Container</h5>
      <div>{header}</div>
      <div>{content}</div>
      <div>{footer}</div>
    </div>
  )
}

export default ComponentSeparationDemo
