import "./index.css";
import { HealthCards } from "./components/HealthCards";

function App() {
  return (
    <main className="app">
      <header className="panel panel--header">
        <p className="eyebrow">Satellite Dashboard</p>
        <h1>Orbital Watch Health Overview</h1>
        <p className="body">Live telemetry-style status cards with inline sparkline trends.</p>
      </header>
      <section className="panel panel--grid">
        <HealthCards />
      </section>
    </main>
  );
}

export default App;
