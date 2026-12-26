:root {
  --bg-dark: #0c0e14;
  --bg-panel: #141820;
  --bg-card: #1a1f2b;
  --border: #2a3142;
  --gold: #d4a017;
  --gold-light: #f0c040;
  --text: #e8e6e3;
  --text-dim: #9a9a9a;
  --accent: #3b82f6;
  --success: #22c55e;
  --danger: #ef4444;
  --warning: #f59e0b;
  --radius: 8px;
  --shadow: 0 4px 24px rgba(0,0,0,0.4);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg-dark);
  color: var(--text);
  overflow: hidden;
  height: 100vh;
  user-select: none;
}

h1, h2, h3, .title {
  font-family: 'Cinzel', serif;
}

.screen {
  display: none;
  width: 100%;
  height: 100%;
}
.screen.active {
  display: flex;
}

/* ========== LOBBY ========== */
#lobby {
  position: relative;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse at 30% 20%, #1a2332 0%, #0c0e14 70%);
}

.lobby-bg {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(212,160,23,0.08) 0%, transparent 40%),
    radial-gradient(circle at 80% 20%, rgba(59,130,246,0.06) 0%, transparent 40%);
  pointer-events: none;
}

.lobby-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 480px;
  width: 90%;
}

.title {
  font-size: 2.8rem;
  font-weight: 700;
  letter-spacing: 4px;
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.3rem;
  text-shadow: 0 0 40px rgba(212,160,23,0.3);
}

.subtitle {
  color: var(--text-dim);
  font-size: 0.95rem;
  margin-bottom: 2rem;
}

.lobby-panel {
  background: var(--bg-panel);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow);
}

.tab-buttons {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.tab-btn {
  flex: 1;
  padding: 0.6rem;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-dim);
  border-radius: var(--radius);
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}
.tab-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: white;
}

.tab-content {
  display: none;
  flex-direction: column;
  gap: 0.8rem;
  text-align: left;
}
.tab-content.active {
  display: flex;
}

label {
  font-size: 0.8rem;
  color: var(--text-dim);
  margin-top: 0.3rem;
}

input, select {
  width: 100%;
  padding: 0.7rem 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text);
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}
input:focus, select:focus {
  border-color: var(--accent);
}

.btn {
  padding: 0.75rem 1.4rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-card);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.95rem;
}
.btn:hover {
  background: #242a38;
  border-color: #3a4558;
}
.btn.primary {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  border-color: #1d4ed8;
  color: white;
  margin-top: 0.8rem;
}
.btn.primary:hover {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
}
.btn.success {
  background: linear-gradient(135deg, #16a34a, #15803d);
  border-color: #15803d;
  color: white;
}
.btn.danger {
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  border-color: #b91c1c;
  color: white;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.room-info {
  margin-top: 1.5rem;
  padding: 1.2rem;
  background: var(--bg-panel);
  border: 1px solid var(--border);
  border-radius: 12px;
}
.room-info.hidden { display: none; }
.room-info strong {
  font-size: 1.6rem;
  letter-spacing: 4px;
  color: var(--gold);
}
.hint {
  font-size: 0.8rem;
  color: var(--text-dim);
  margin-top: 0.6rem;
}

/* ========== GAME UI ========== */
#game {
  flex-direction: column;
  background: #0a0c12;
}

#top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background: linear-gradient(180deg, #12151e, #0e1118);
  border-bottom: 1px solid var(--border);
  height: 48px;
  flex-shrink: 0;
}

.top-left, .top-right {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  font-size: 0.9rem;
}
.top-center {
  font-family: 'Cinzel', serif;
  font-weight: 600;
  color: var(--gold);
  font-size: 1.05rem;
}

.resource {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  background: var(--bg-card);
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  border: 1px solid var(--border);
  font-variant-numeric: tabular-nums;
}
.resource .icon {
  font-size: 0.95rem;
}

#main-area {
  display: flex;
  flex: 1;
  overflow: hidden;
}

#map-container {
  flex: 1;
  position: relative;
  background: #0a0c12;
  overflow: hidden;
}

#map-canvas {
  width: 100%;
  height: 100%;
  display: block;
  cursor: grab;
}
#map-canvas:active {
  cursor: grabbing;
}

#map-controls {
  position: absolute;
  bottom: 16px;
  left: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
#map-controls button {
  width: 36px;
  height: 36px;
  background: var(--bg-panel);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 6px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.15s;
}
#map-controls button:hover {
  background: #1e2433;
}

#tooltip {
  position: absolute;
  pointer-events: none;
  background: rgba(12,14,20,0.95);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
  font-size: 0.85rem;
  z-index: 20;
  max-width: 220px;
  box-shadow: var(--shadow);
}
#tooltip.hidden { display: none; }

#side-panel {
  width: 300px;
  background: var(--bg-panel);
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  flex-shrink: 0;
}

.panel-section {
  padding: 0.9rem 1rem;
  border-bottom: 1px solid var(--border);
}
.panel-section h3 {
  font-size: 0.85rem;
  color: var(--gold);
  margin-bottom: 0.6rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}

#prov-info p, #army-list p, #build-list p {
  font-size: 0.9rem;
  margin-bottom: 0.35rem;
}
#prov-info .name {
  font-family: 'Cinzel', serif;
  font-size: 1.15rem;
  color: var(--gold-light);
  margin-bottom: 0.4rem;
}

#action-buttons, #build-list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
#action-buttons .btn, #build-list .btn {
  font-size: 0.85rem;
  padding: 0.5rem 0.7rem;
  text-align: left;
}

#bottom-bar {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.6rem 1rem;
  background: linear-gradient(0deg, #12151e, #0e1118);
  border-top: 1px solid var(--border);
  height: 52px;
  flex-shrink: 0;
}

#speed-control {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  color: var(--text-dim);
}
.speed-btn {
  width: 32px;
  height: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
}
.speed-btn.active {
  background: var(--accent);
  border-color: var(--accent);
}

/* Modal */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}
.modal.hidden { display: none; }
.modal-content {
  background: var(--bg-panel);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.5rem;
  max-width: 560px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
  box-shadow: var(--shadow);
}
.modal-close {
  position: absolute;
  top: 10px;
  right: 14px;
  background: none;
  border: none;
  color: var(--text-dim);
  font-size: 1.5rem;
  cursor: pointer;
}
.modal-close:hover { color: white; }

/* Toast */
#toast-container {
  position: fixed;
  top: 60px;
  right: 16px;
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.toast {
  background: var(--bg-panel);
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  padding: 0.7rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  box-shadow: var(--shadow);
  animation: slideIn 0.3s ease;
}
.toast.success { border-left-color: var(--success); }
.toast.danger { border-left-color: var(--danger); }
.toast.warning { border-left-color: var(--warning); }

@keyframes slideIn {
  from { transform: translateX(40px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #2a3142;
  border-radius: 3px;
}

/* Responsive */
@media (max-width: 900px) {
  #side-panel {
    width: 260px;
  }
  .title {
    font-size: 2rem;
  }
}
