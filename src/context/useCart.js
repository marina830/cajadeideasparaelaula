import { useContext } from "react";
import { CartContext } from "./cartContextValue.js";

export const useCart = () => useContext(CartContext);
