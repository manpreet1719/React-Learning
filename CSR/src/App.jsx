export default function App() {
  return (
    <main className="app-shell">
      <h1>React CSR Example</h1>
      <p>This page is rendered entirely on the client using React.</p>
      <button onClick={() => alert('Client-side React is active!')}>Click me</button>
    </main>
  )
}
