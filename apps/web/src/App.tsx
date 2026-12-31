import { useEffect, useState } from 'react';
import { defaultServices, formatDuration } from './lib/services';

type ApiState = 'checking' | 'online' | 'offline';

export function App() {
  const [apiState, setApiState] = useState<ApiState>('checking');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((response) => {
        if (!cancelled) setApiState(response.ok ? 'online' : 'offline');
      })
      .catch(() => {
        if (!cancelled) setApiState('offline');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="page">
      <h1>AgendaPet</h1>
      <p className="hint">
        Agenda, estoque com validade e lembretes para pet shops e clínicas
        pequenas.
      </p>

      <section className="card">
        <h2>Status da API</h2>
        <p>
          {apiState === 'checking' && 'Verificando…'}
          {apiState === 'online' && (
            <strong data-state="online">Online</strong>
          )}
          {apiState === 'offline' && (
            <strong data-state="offline">
              Offline — suba a API com <code>npm run dev:api</code>
            </strong>
          )}
        </p>
      </section>

      <section className="card">
        <h2>Serviços</h2>
        <table className="services">
          <thead>
            <tr>
              <th>Serviço</th>
              <th>Duração padrão</th>
            </tr>
          </thead>
          <tbody>
            {defaultServices.map((service) => (
              <tr key={service.id}>
                <td>{service.name}</td>
                <td>{formatDuration(service.durationMinutes)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hint">
          Cadastro de tutores/pets e agenda com bloqueio de conflito são as
          próximas etapas — veja o roadmap.
        </p>
      </section>
    </main>
  );
}
