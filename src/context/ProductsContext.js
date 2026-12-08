"use client";
// ডাটাবেস থেকে আসা পণ্য ও ক্যাটাগরি সব পেজে শেয়ার করা
import { createContext, useContext } from "react";

const ProductsContext = createContext({ products: [], categories: [] });

export function ProductsProvider({ products, categories, children }) {
  return (
    <ProductsContext.Provider value={{ products, categories }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}
