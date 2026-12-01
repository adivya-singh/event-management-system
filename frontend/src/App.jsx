function App() {
  return (
    <main className="page-shell">
      <section className="welcome-card" aria-labelledby="welcome-title">
        <p className="eyebrow">College capstone project</p>
        <h1 id="welcome-title">Event Management System</h1>
        <p className="intro">
          Your project workspace is ready. Event discovery, registration, and
          organiser tools will be added in upcoming development phases.
        </p>
        <div className="status-row">
          <span className="status-dot" aria-hidden="true" />
          Frontend is running
        </div>
      </section>
    </main>
  )
}

export default App
