import { useState, useEffect } from "react";

const API_BASE = "https://restcountries.com/v3.1";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;800&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #13131a;
    --surface2: #1c1c26;
    --border: #2a2a3a;
    --accent: #6ee7b7;
    --accent2: #818cf8;
    --danger: #f87171;
    --text: #e2e8f0;
    --text-muted: #64748b;
    --font-head: 'Syne', sans-serif;
    --font-mono: 'DM Mono', monospace;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-head); }

  .app {
    min-height: 100vh;
    padding: 2rem;
    max-width: 1100px;
    margin: 0 auto;
  }

  .header {
    margin-bottom: 2.5rem;
    border-bottom: 1px solid var(--border);
    padding-bottom: 1.5rem;
  }

  .header h1 {
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    font-weight: 800;
    letter-spacing: -1px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .header p {
    color: var(--text-muted);
    font-size: 0.85rem;
    font-family: var(--font-mono);
    margin-top: 0.4rem;
  }

  .controls {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    align-items: center;
  }

  .search-box {
    flex: 1;
    min-width: 220px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0.7rem 1rem;
    color: var(--text);
    font-family: var(--font-mono);
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.2s;
  }
  .search-box:focus { border-color: var(--accent); }
  .search-box::placeholder { color: var(--text-muted); }

  .btn {
    background: var(--accent);
    color: #0a0a0f;
    border: none;
    border-radius: 8px;
    padding: 0.7rem 1.4rem;
    font-family: var(--font-head);
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.1s;
  }
  .btn:hover { opacity: 0.85; }
  .btn:active { transform: scale(0.97); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .btn-outline {
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 8px;
    padding: 0.7rem 1.2rem;
    font-family: var(--font-head);
    font-size: 0.85rem;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
  }
  .btn-outline:hover { border-color: var(--accent); background: var(--surface2); }

  .status-bar {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .status-bar.loading { background: #1e2a20; color: var(--accent); border: 1px solid #2a4a30; }
  .status-bar.error   { background: #2a1a1a; color: var(--danger); border: 1px solid #4a2a2a; }
  .status-bar.success { background: #1a1e2a; color: var(--accent2); border: 1px solid #2a3050; }

  .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .dot.green { background: var(--accent); animation: pulse 1.2s infinite; }
  .dot.red   { background: var(--danger); }
  .dot.blue  { background: var(--accent2); }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .request-block {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1rem 1.2rem;
    margin-bottom: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
  }
  .request-block label {
    color: var(--text-muted);
    text-transform: uppercase;
    font-size: 0.65rem;
    letter-spacing: 1px;
    display: block;
    margin-bottom: 0.4rem;
  }
  .request-block .url { color: var(--accent); word-break: break-all; }
  .method-badge {
    display: inline-block;
    background: var(--accent2);
    color: #fff;
    border-radius: 4px;
    padding: 2px 8px;
    font-size: 0.7rem;
    font-weight: 500;
    margin-right: 0.5rem;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.2rem;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s;
    cursor: pointer;
  }
  .card:hover { border-color: var(--accent); transform: translateY(-3px); }

  .card-flag {
    width: 100%;
    height: 130px;
    object-fit: cover;
    display: block;
    border-bottom: 1px solid var(--border);
  }

  .card-body { padding: 1rem; }
  .card-name {
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .card-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    color: var(--text-muted);
    font-family: var(--font-mono);
    margin-top: 0.25rem;
  }
  .card-row span:last-child { color: var(--text); }

  .detail-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    animation: slideIn 0.25s ease;
  }
  @keyframes slideIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: none; } }

  .detail-top {
    display: flex;
    gap: 1.5rem;
    align-items: flex-start;
    flex-wrap: wrap;
  }
  .detail-flag {
    width: 140px;
    border-radius: 6px;
    border: 1px solid var(--border);
    flex-shrink: 0;
  }
  .detail-info { flex: 1; min-width: 200px; }
  .detail-name { font-size: 1.5rem; font-weight: 800; margin-bottom: 0.8rem; }
  .tag {
    display: inline-block;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 5px;
    padding: 2px 9px;
    font-size: 0.72rem;
    font-family: var(--font-mono);
    margin: 2px;
    color: var(--text-muted);
  }

  .raw-response {
    margin-top: 1.2rem;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 1rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    overflow-x: auto;
    max-height: 220px;
    overflow-y: auto;
    color: #94a3b8;
  }
  .raw-response .key { color: var(--accent2); }
  .raw-response .val { color: var(--accent); }
  .raw-response .label {
    color: var(--text-muted);
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 0.5rem;
  }

  .tabs {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid var(--border);
    padding-bottom: 0;
  }
  .tab {
    background: none;
    border: none;
    color: var(--text-muted);
    font-family: var(--font-head);
    font-size: 0.85rem;
    padding: 0.5rem 1rem;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: color 0.2s;
    margin-bottom: -1px;
  }
  .tab.active { color: var(--accent); border-bottom-color: var(--accent); }

  .empty { text-align: center; padding: 3rem; color: var(--text-muted); font-size: 0.9rem; }

  .http-status {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    padding: 0.3rem 0.7rem;
    border-radius: 5px;
    font-weight: 500;
  }
  .http-200 { background: #1a2e1a; color: #6ee7b7; border: 1px solid #2a4a2a; }
  .http-err { background: #2e1a1a; color: #f87171; border: 1px solid #4a2a2a; }

  .close-btn {
    background: none;
    border: 1px solid var(--border);
    color: var(--text-muted);
    border-radius: 6px;
    padding: 4px 10px;
    cursor: pointer;
    font-size: 0.8rem;
    font-family: var(--font-mono);
    float: right;
    transition: border-color 0.2s;
  }
  .close-btn:hover { border-color: var(--danger); color: var(--danger); }
`;

function JsonPreview({ data }) {
  const json = JSON.stringify(data, null, 2);
  const lines = json.split("\n").slice(0, 30);
  return (
    <div className="raw-response">
      <div className="label">Response JSON (primeros campos)</div>
      <pre style={{ whiteSpace: "pre-wrap" }}>{lines.join("\n")}{json.split("\n").length > 30 ? "\n  ..." : ""}</pre>
    </div>
  );
}

function CountryCard({ country, onClick }) {
  const name = country.name?.common || "Desconocido";
  const capital = country.capital?.[0] || "N/A";
  const pop = country.population?.toLocaleString() || "N/A";
  const region = country.region || "N/A";
  const flag = country.flags?.svg || country.flags?.png || "";
  return (
    <div className="card" onClick={() => onClick(country)}>
      <img className="card-flag" src={flag} alt={`Bandera de ${name}`} />
      <div className="card-body">
        <div className="card-name">{name}</div>
        <div className="card-row"><span>Capital</span><span>{capital}</span></div>
        <div className="card-row"><span>Población</span><span>{pop}</span></div>
        <div className="card-row"><span>Región</span><span>{region}</span></div>
      </div>
    </div>
  );
}

function DetailPanel({ country, onClose }) {
  const name = country.name?.common || "";
  const official = country.name?.official || "";
  const capital = country.capital?.[0] || "N/A";
  const pop = country.population?.toLocaleString() || "N/A";
  const area = country.area?.toLocaleString() || "N/A";
  const region = `${country.region || ""} / ${country.subregion || ""}`;
  const currencies = Object.values(country.currencies || {}).map(c => `${c.name} (${c.symbol})`).join(", ") || "N/A";
  const languages = Object.values(country.languages || {}).join(", ") || "N/A";
  const tlds = (country.tld || []).join(", ") || "N/A";
  const flag = country.flags?.svg || country.flags?.png || "";

  return (
    <div className="detail-panel">
      <button className="close-btn" onClick={onClose}>✕ cerrar</button>
      <div className="detail-top">
        <img className="detail-flag" src={flag} alt={name} />
        <div className="detail-info">
          <div className="detail-name">{name}</div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "0.8rem", fontFamily: "var(--font-mono)" }}>{official}</div>
          {[
            ["Capital", capital], ["Población", pop], ["Área", `${area} km²`],
            ["Región", region], ["Monedas", currencies], ["Idiomas", languages], ["TLD", tlds]
          ].map(([k, v]) => (
            <div key={k} className="card-row" style={{ marginBottom: "0.35rem" }}>
              <span>{k}</span><span style={{ color: "var(--text)", maxWidth: "60%", textAlign: "right" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <JsonPreview data={country} />
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("buscar");
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [status, setStatus] = useState(null); // {type, msg}
  const [httpCode, setHttpCode] = useState(null);
  const [lastUrl, setLastUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [rawResponse, setRawResponse] = useState(null);

  const doFetch = async (url) => {
    setLoading(true);
    setStatus({ type: "loading", msg: `GET ${url}` });
    setLastUrl(url);
    setSelected(null);
    setRawResponse(null);
    try {
      const res = await fetch(url);
      setHttpCode(res.status);
      if (!res.ok) {
        const text = await res.text();
        setStatus({ type: "error", msg: `Error ${res.status}: ${res.statusText}` });
        setRawResponse({ error: res.status, message: res.statusText, url });
        setCountries([]);
      } else {
        const data = await res.json();
        const arr = Array.isArray(data) ? data : [data];
        setCountries(arr);
        setRawResponse(arr[0] || data);
        setStatus({ type: "success", msg: `${res.status} OK — ${arr.length} país(es) recibidos` });
      }
    } catch (err) {
      setHttpCode(null);
      setStatus({ type: "error", msg: `Error de red: ${err.message}` });
      setCountries([]);
      setRawResponse({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const searchByName = () => {
    if (!query.trim()) return;
    doFetch(`${API_BASE}/name/${encodeURIComponent(query.trim())}`);
  };

  const loadAll = () => doFetch(`${API_BASE}/all?fields=name,capital,population,region,flags`);
  const loadRegion = (r) => doFetch(`${API_BASE}/region/${r}`);
  const testError = () => doFetch(`${API_BASE}/name/xyzpaispaisque123noexiste`);

  useEffect(() => { loadAll(); }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <h1>🌍 REST Countries Explorer</h1>
          <p>Taller ADSO — Consumo de API externa con React · fetch() · manejo de errores HTTP</p>
        </div>

        <div className="tabs">
          {[["buscar","🔍 Buscar país"],["region","🗺 Por región"],["error","⚠ Prueba de error"]].map(([id, label]) => (
            <button key={id} className={`tab ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>

        {tab === "buscar" && (
          <div className="controls">
            <input
              className="search-box"
              placeholder="Nombre del país (ej: Colombia, Japan, France...)"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && searchByName()}
            />
            <button className="btn" onClick={searchByName} disabled={loading || !query.trim()}>Buscar</button>
            <button className="btn-outline" onClick={loadAll} disabled={loading}>Ver todos</button>
          </div>
        )}

        {tab === "region" && (
          <div className="controls">
            {["Africa","Americas","Asia","Europe","Oceania"].map(r => (
              <button key={r} className="btn-outline" onClick={() => loadRegion(r)} disabled={loading}>{r}</button>
            ))}
          </div>
        )}

        {tab === "error" && (
          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", fontFamily: "var(--font-mono)", marginBottom: "1rem" }}>
              Esta prueba hace una petición a un país que NO existe para demostrar el manejo del error HTTP 404.
            </p>
            <button className="btn" style={{ background: "var(--danger)" }} onClick={testError} disabled={loading}>
              Disparar error 404
            </button>
          </div>
        )}

        {lastUrl && (
          <div className="request-block">
            <label>Request enviado</label>
            <span className="method-badge">GET</span>
            <span className="url">{lastUrl}</span>
          </div>
        )}

        {status && (
          <div className={`status-bar ${status.type}`}>
            <div className={`dot ${status.type === "loading" ? "green" : status.type === "error" ? "red" : "blue"}`}></div>
            {httpCode && (
              <span className={`http-status ${httpCode < 400 ? "http-200" : "http-err"}`}>{httpCode}</span>
            )}
            {status.msg}
          </div>
        )}

        {selected && <DetailPanel country={selected} onClose={() => setSelected(null)} />}

        {countries.length > 0 ? (
          <div className="grid">
            {countries.map((c, i) => (
              <CountryCard key={i} country={c} onClick={setSelected} />
            ))}
          </div>
        ) : (
          !loading && status?.type === "error" && rawResponse && (
            <div className="raw-response" style={{ margin: "0" }}>
              <div className="label">Response de error</div>
              <pre>{JSON.stringify(rawResponse, null, 2)}</pre>
            </div>
          )
        )}
      </div>
    </>
  );
}
