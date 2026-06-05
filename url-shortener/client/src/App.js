import React, { useState } from "react";

const API =
  process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:5000");

export default function App() {
  const [url, setUrl]         = useState("");
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied]   = useState(false);
  const [history, setHistory] = useState([]);

  const shorten = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`${API}/api/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      setResult(data);
      setHistory((h) =>
        [{ original: url.trim(), short: data.shortUrl, clicks: data.clicks }, ...h].slice(0, 5)
      );
      setUrl("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(result.shortUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleKey = (e) => e.key === "Enter" && shorten();

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <h1 className="logo">
          sni<span className="logo-accent">p</span>
        </h1>
        <p className="tagline">long urls, cut short</p>
      </header>

      {/* ── Card ── */}
      <div className="card">
        <label className="field-label" htmlFor="url-input">
          Paste your URL
        </label>

        <div className="input-row">
          <input
            id="url-input"
            className="url-input"
            type="url"
            placeholder="https://example.com/very/long/url/goes/here"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKey}
          />
          <button
            className="btn-snip"
            onClick={shorten}
            disabled={loading || !url.trim()}
          >
            {loading ? "Snipping…" : "Snip →"}
          </button>
        </div>

        {error && <div className="error-box">⚠ {error}</div>}

        {result && (
          <div className="result-box">
            <div className="result-label">Your short URL</div>
            <div className="result-row">
              <a
                className="short-url"
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
              >
                {result.shortUrl}
              </a>
              <button
                className={`btn-copy${copied ? " copied" : ""}`}
                onClick={copy}
              >
                {copied ? "✓ Copied" : "Copy"}
              </button>
            </div>
            <div className="stats-row">
              <span className="stat-chip">
                clicks: <span className="stat-value">{result.clicks}</span>
              </span>
              <span className="stat-chip">
                code: <span className="stat-value">{result.shortCode}</span>
              </span>
            </div>
          </div>
        )}

        {history.length > 0 && (
          <>
            <hr className="divider" />
            <div className="history-label">Recent — this session</div>
            {history.map((item, i) => (
              <div key={i} className="history-item">
                <span className="history-original" title={item.original}>
                  {item.original}
                </span>
                <a
                  className="history-short"
                  href={item.short}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.short.replace(/https?:\/\//, "")}
                </a>
              </div>
            ))}
          </>
        )}
      </div>

      <footer className="footer">
        built with mongodb · express · react · node
      </footer>
    </div>
  );
}
