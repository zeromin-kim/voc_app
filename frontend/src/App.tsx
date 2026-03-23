import { useEffect, useState } from "react";

type HealthResponse = {
  app: string;
  db: {
    host: string;
    name: string;
    port: string;
  };
  status: string;
};

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadHealth() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/health");
        if (!response.ok) {
          throw new Error(`request failed: ${response.status}`);
        }

        const data = (await response.json()) as HealthResponse;
        setHealth(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "unknown error";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    void loadHealth();
  }, []);

  return (
    <main className="page">
      <section className="panel">
        <p className="eyebrow">VOC App</p>
        <h1>Frontend API 연결 확인</h1>
        <p className="description">
          현재 목표는 React + Vite + TypeScript 프론트엔드에서 백엔드{" "}
          <code>/health</code> 호출이 정상 동작하는지 확인하는 것입니다.
        </p>

        <div className="status-block">
          <span className="label">Request status</span>
          {loading && <p>Loading backend health...</p>}
          {!loading && error && <p className="error">Failed: {error}</p>}
          {!loading && !error && health && (
            <p className="success">Connected: {health.status}</p>
          )}
        </div>

        <div className="response-block">
          <span className="label">Response</span>
          <pre>{JSON.stringify(health, null, 2)}</pre>
        </div>
      </section>
    </main>
  );
}

export default App;
