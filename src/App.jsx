// src/App.jsx
import { Routes, Route, Link } from "react-router-dom";
import { useCart } from "./context/CartContext.jsx";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import Checkout from "./components/Checkout";
import "./index.css";

function NotFound() {
  return (
    <section className="container ilc">
      <h2 className="ilc__title">404</h2>
      <p className="ilc__text">La página que buscás no existe.</p>
    </section>
  );
}

export default function App() {
  const base = import.meta.env.BASE_URL;

  // 👇 Todo viene del Context (sin buyer ni doBuy aquí)
  const {
    cartOpen, setCartOpen,
    cart, count, subtotal,
    removeItem, inc, dec, clear,
  } = useCart();

  return (
    <div className="page">
      <NavBar onToggleCart={() => setCartOpen(v => !v)} cartCount={count} />

      <Routes>
        <Route path="/" element={<ItemListContainer base={base} />} />
        <Route path="/categoria/:categoryId" element={<ItemListContainer base={base} />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer base={base} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {cartOpen && (
        <div className="cart-panel" onClick={() => setCartOpen(false)}>
          <div className="cart-panel__inner container" onClick={(e) => e.stopPropagation()}>
            {/* IZQUIERDA */}
            <aside className="cart-col cart-col--left">
              <h3>Resumen</h3>
              <div className="summary-row"><span>Ítems</span><b>{count}</b></div>
              <div className="summary-row"><span>Subtotal</span><b>${subtotal.toLocaleString("es-AR")}</b></div>
              <button className="btn btn--danger" onClick={clear} disabled={cart.length === 0}>
                Vaciar carrito
              </button>
            </aside>

            {/* CENTRO */}
            <main className="cart-col cart-col--center">
              <h3>Tu selección</h3>
              {cart.length === 0 ? (
                <p className="muted">Aún no agregaste productos.</p>
              ) : (
                <div className="table">
                  <div className="thead">
                    <span>Imagen</span>
                    <span>Nombre</span>
                    <span>Cantidad</span>
                    <span>Precio</span>
                    <span>Total</span>
                    <span>Acción</span>
                  </div>
                  {cart.map((it) => (
                    <div className="trow" key={it.id}>
                      <img src={`${base}img/${it.image}`} alt={it.title} />
                      <span>{it.title}</span>
                      <div className="qty">
                        <button onClick={() => dec(it.id)}>-</button>
                        <span>{it.qty}</span>
                        <button onClick={() => inc(it.id)}>+</button>
                      </div>
                      <span>${it.price.toLocaleString("es-AR")}</span>
                      <b>${(it.price * it.qty).toLocaleString("es-AR")}</b>
                      <button className="link danger" onClick={() => removeItem(it.id)}>
                        Eliminar
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </main>

            {/* DERECHA */}
            <aside className="cart-col cart-col--right">
              <h3>¿Listo para comprar?</h3>
              <p className="muted">Completá tus datos y confirmá la compra en el checkout.</p>
              <Link
                to="/checkout"
                className={`btn btn--primary ${cart.length === 0 ? "disabled" : ""}`}
                aria-disabled={cart.length === 0}
                onClick={(e) => { if (cart.length === 0) e.preventDefault(); }}
              >
                Ir al Checkout
              </Link>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
