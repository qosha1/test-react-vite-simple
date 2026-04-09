import { useState } from "react";

function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div
      data-testid="modal-overlay"
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
    >
      <div
        data-testid="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ background: "white", borderRadius: 8, padding: 24, maxWidth: 480, width: "90%", position: "relative" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <button data-testid="modal-close" onClick={onClose} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer" }}>
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 40, fontFamily: "sans-serif" }}>
      <h1>React + Vite Test</h1>
      <p>Simple React application built with Vite.</p>

      <section style={{ marginTop: 32 }}>
        <h2>Feature Preview</h2>
        <p>Click the button below to learn more about our upcoming features.</p>
        <button
          data-testid="open-modal-btn"
          onClick={() => { setModalOpen(true); setConfirmed(false); }}
          style={{ padding: "10px 20px", background: "#6366f1", color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 16 }}
        >
          Learn More
        </button>
        {confirmed && (
          <p data-testid="confirmation-text" style={{ marginTop: 12, color: "#16a34a", fontWeight: "bold" }}>
            You're on the list! We'll notify you when it launches.
          </p>
        )}
      </section>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Coming Soon">
        <p>We're building something exciting — a brand new dashboard experience with real-time analytics and collaboration tools.</p>
        <ul style={{ lineHeight: 1.8 }}>
          <li>Real-time data visualization</li>
          <li>Team collaboration workspace</li>
          <li>Custom report builder</li>
        </ul>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button
            data-testid="modal-confirm"
            onClick={() => { setConfirmed(true); setModalOpen(false); }}
            style={{ padding: "8px 16px", background: "#6366f1", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}
          >
            Notify Me
          </button>
          <button
            data-testid="modal-cancel"
            onClick={() => setModalOpen(false)}
            style={{ padding: "8px 16px", background: "#e5e7eb", color: "#374151", border: "none", borderRadius: 4, cursor: "pointer" }}
          >
            Maybe Later
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default App;
