import { useState } from "react";
import { useCart } from "../context/useCart.js";
import { db } from "../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function Checkout() {
  const { cart, subtotal, buyer, setBuyer, clear, canBuy } = useCart();
  const [orderId, setOrderId] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleBuy = async () => {
    if (!canBuy) return;
    setSending(true);
    setError("");

    try {
      const docRef = await addDoc(collection(db, "orders"), {
        buyer,
        items: cart.map((it) => ({
          id: it.id,
          title: it.title,
          price: it.price,
          qty: it.qty,
        })),
        total: subtotal,
        date: serverTimestamp(),
      });
      setOrderId(docRef.id);
      clear();
    } catch (e) {
      console.error("Error al generar la orden:", e);
      setError("No pudimos registrar tu compra. Revisá tu conexión e intentá de nuevo; tu carrito sigue guardado.");
    } finally {
      setSending(false);
    }
  };

  if (orderId)
    return (
      <section className="container ilc">
        <h2>¡Compra realizada con éxito!</h2>
        <p>Tu número de orden es: <b>{orderId}</b></p>
      </section>
    );

  return (
    <section className="container ilc">
      <h2>Checkout</h2>

      <label>Nombre
        <input
          type="text"
          value={buyer.name}
          onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
        />
      </label>

      <label>Email
        <input
          type="email"
          value={buyer.email}
          onChange={(e) => setBuyer({ ...buyer, email: e.target.value })}
        />
      </label>

      <label>Teléfono
        <input
          type="tel"
          value={buyer.phone}
          onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
        />
      </label>

      {error && <p className="checkout__error" role="alert">{error}</p>}

      <button
        className="btn btn--primary"
        disabled={!canBuy || sending}
        onClick={handleBuy}
      >
        {sending ? "Procesando..." : `Confirmar compra por $${subtotal.toLocaleString("es-AR")}`}
      </button>
    </section>
  );
}
