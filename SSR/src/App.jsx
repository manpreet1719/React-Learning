import './style.css'

export default function App() {
  return (
    <main className="app-shell">
      <h1>React SSR Example</h1>
      <p>This page is rendered on the server and hydrated on the client.</p>
      <button onClick={() => alert('Client hydration works!')}>Click me</button>
    </main>
  )
}
