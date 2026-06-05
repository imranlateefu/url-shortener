import React, { useState } from "react";

const API =
  process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:5000");

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0a",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    fontFamily: "'Syne', sans-serif",
  },
  header: {
    marginBottom: "3.5rem",
    textAlign: "center",
  },
  logo: {
    fontSize: "clamp(3rem, 8vw, 5.5rem)",
    fontWeight: 800,
    letterSpacing: "-0.04em",
    color: "#f0ede6",
    lineHeight: 1,
    position: "relative",
    display: "inline-block",
  },
  logoAccent: {
    color: "#c8f04a",
  },
  tagline: {
    marginTop: "0.75rem",
    fontSize: "0.95rem",
    color: "#555",
    fontFamily: "'Space Mono', monospace",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  card: {
    width: "100%",
    maxWidth: "600px",
    background: "#111",
    border: "1px solid #222",
    borderRadius: "2px",
    padding: "2.5rem",
  },
  label: {
    display: "block",
    fontSize: "0.75rem",
    fontFamily: "'Space Mono', monospace",
    color: "#555",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    marginBottom: "0.6rem",
  },
  inputRow: {
    display: "flex",
    gap: "0",
  },
  input: {
    flex: 1,
    background: "#0a0a0a",
    border: "1px solid #2a2a2a",
    borderRight: "none",
    color: "#f0ede6",
    fontSize: "1rem",
    padding: "0.85rem 1rem",
    fontFamily: "'Space Mono', monospace",
    outline: "none",
    borderRadius: "2px 0 0 2px",
    transition: "border-color 0.2s",
  },
  btn: {
    background: "#c8f04a",
    color: "#0a0a0a",
    border: "none",
    padding: "0.85rem 1.5rem",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.9rem",
    letterSpacing: "0.05em",
    cursor: "pointer",
    borderRadius: "0 2px 2px 0",
    textTransform: "uppercase",
    transition: "background 0.15s, transform 0.1s",
    whiteSpace: "nowrap",
  },
  btnDisabled: {
    background: "#2a2a2a",
    color: "#444",
    cursor: "not-allowed",
    transform: "none",
  },
  error: {
    marginTop: "1rem",
    padding: "0.75rem 1rem",
    background: "rgba(255,80,80,0.08)",
    border: "1px solid rgba(255,80,80,0.2)",
    color: "#ff6b6b",
    fontFamily: "'Space Mono', monospace",
    fontSize: "0.8rem",
    borderRadius: "2px",
  },
  resultBox: {
    marginTop: "1.75rem",
    padding: "1.5rem",
    background: "#0a0a0a",
    border: "1px solid #2a2a2a",
    borderRadius: "2px",
  },
  resultLabel: {
    fontSize: "0.7rem",
    fontFamily: "'Space Mono', monospace",
    color: "#444",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    marginBottom: "0.75rem",
  },
  resultRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  shortUrl: {
    flex: 1,
    fontSize: "1.1rem",
    fontFamily: "'Space Mono', monospace",
    color: "#c8f04a",
    fontWeight: 700,
    wordBreak: "break-all",
    minWidth: "0",
  },
  copyBtn: {
    background: "transparent",
    border: "1px solid #2a2a2a",
    color: "#f0ede6",
    padding: "0.5rem 1rem",
    fontFamily: "'Space Mono', monospace",
    fontSize: "0.75rem",
    cursor: "pointer",
    borderRadius: "2px",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    transition: "all 0.15s",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  copyBtnSuccess: {
    background: "#c8f04a",
    border: "1px solid #c8f04a",
    color: "#0a0a0a",
  },
  statsRow: {
    marginTop: "1rem",
    display: "flex",
    gap: "1.5rem",
    flexWrap: "wrap",
  },
  statChip: {
    fontSize: "0.72rem",
    fontFamily: "'Space Mono', monospace",
    color: "#444",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
  },
  statValue: {
    color: "#888",
  },
  divider: {
    margin: "2rem 0 1.5rem",
    borderTop: "1px solid #1a1a1a",
  },
  historyLabel: {
    fontSize: "0.7rem",
    fontFamily: "'Space Mono', monospace",
    color: "#333",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    marginBottom: "0.75rem",
  },
  historyItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.6rem 0",
    borderBottom: "1px solid #181818",
    gap: "1rem",
  },
  historyOriginal: {
    fontSize: "0.75rem",
    color: "#444",
    fontFamily: "'Space Mono', monospace",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    flex: 1,
    minWidth: 0,
  },
  historyShort: {
    fontSize: "0.75rem",
    color: "#c8f04a",
    fontFamily: "'Space Mono', monospace",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  footer: {
    marginTop: "3rem",
    fontSize: "0.7rem",
    fontFamily: "'Space Mono', monospace",
    color: "#2a2a2a",
    textAlign: "center",
  },
};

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
      setHistory((h) => [{ original: url.trim(), short: data.shortUrl, clicks: data.clicks }, ...h].slice(0, 5));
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
    <div style={styles.root}>
      <header style={styles.header}>
        <h1 style={styles.logo}>
          sni<span style={styles.logoAccent}>p</span>
        </h1>
        <p style={styles.tagline}>long urls, cut short</p>
      </header>

      <div style={styles.card}>
        <label style={styles.label} htmlFor="url-input">Paste your URL</label>
        <div style={styles.inputRow}>
          <input
            id="url-input"
            style={styles.input}
            type="url"
            placeholder="https://example.com/very/long/url/goes/here"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKey}
            onFocus={(e) => (e.target.style.borderColor = "#c8f04a")}
            onBlur={(e) => (e.target.style.borderColor = "#2a2a2a")}
          />
          <button
            style={{ ...styles.btn, ...(loading || !url.trim() ? styles.btnDisabled : {}) }}
            onClick={shorten}
            disabled={loading || !url.trim()}
            onMouseEnter={(e) => { if (!loading && url.trim()) e.target.style.background = "#d4f55c"; }}
            onMouseLeave={(e) => { if (!loading && url.trim()) e.target.style.background = "#c8f04a"; }}
          >
            {loading ? "Snipping…" : "Snip →"}
          </button>
        </div>

        {error && <div style={styles.error}>⚠ {error}</div>}

        {result && (
          <div style={styles.resultBox}>
            <div style={styles.resultLabel}>Your short URL</div>
            <div style={styles.resultRow}>
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                style={{ ...styles.shortUrl, textDecoration: "none" }}
              >
                {result.shortUrl}
              </a>
              <button
                style={{ ...styles.copyBtn, ...(copied ? styles.copyBtnSuccess : {}) }}
                onClick={copy}
              >
                {copied ? "✓ Copied" : "Copy"}
              </button>
            </div>
            <div style={styles.statsRow}>
              <span style={styles.statChip}>
                clicks: <span style={styles.statValue}>{result.clicks}</span>
              </span>
              <span style={styles.statChip}>
                code: <span style={styles.statValue}>{result.shortCode}</span>
              </span>
            </div>
          </div>
        )}

        {history.length > 0 && (
          <>
            <hr style={styles.divider} />
            <div style={styles.historyLabel}>Recent — this session</div>
            {history.map((item, i) => (
              <div key={i} style={styles.historyItem}>
                <span style={styles.historyOriginal} title={item.original}>
                  {item.original}
                </span>
                <a
                  href={item.short}
                  target="_blank"
                  rel="noreferrer"
                  style={{ ...styles.historyShort, textDecoration: "none" }}
                >
                  {item.short.replace(/https?:\/\//, "")}
                </a>
              </div>
            ))}
          </>
        )}
      </div>

      <footer style={styles.footer}>
        built with mongodb · express · react · node
      </footer>
    </div>
  );
}
