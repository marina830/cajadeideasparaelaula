// src/services/products.js
import { db } from "./firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";

/**
 * Trae el listado de productos desde Firestore.
 * Filtra por categoría y por texto (si se mandan).
 */
export async function getProducts({ categoryId, q }) {
  const snap = await getDocs(collection(db, "productos"));
  let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

  if (categoryId) {
    items = items.filter((it) => (it.category || "").toLowerCase() === categoryId.toLowerCase());
  }
  if (q && q.trim()) {
    const s = q.toLowerCase();
    items = items.filter((it) => (it.title || "").toLowerCase().includes(s));
  }
  return items;
}

/**
 * Trae 1 producto por id desde Firestore.
 */
export async function getProductById(id) {
  const ref = doc(db, "productos", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}
