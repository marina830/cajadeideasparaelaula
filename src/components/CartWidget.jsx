// src/components/CartWidget.jsx
export default function CartWidget({ count = 0, onToggle }) {
  return (
    <button className="cart-btn" onClick={onToggle} aria-label="Abrir carrito">
      {/* ícono simple */}
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 6h15l-1.5 8.5H8L6 6Z" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9" cy="20" r="1.6" fill="currentColor" />
        <circle cx="18" cy="20" r="1.6" fill="currentColor" />
      </svg>
      {count > 0 && <span className="cart-badge">{count}</span>}
    </button>
  );
}
