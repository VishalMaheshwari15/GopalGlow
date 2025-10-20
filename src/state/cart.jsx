import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartCtx = createContext(null);

export function CartProvider({children}){
  const [items, setItems] = useState(()=>{
    try { return JSON.parse(localStorage.getItem("gg_cart")||"[]"); } catch { return []; }
  });

  useEffect(()=>{
    localStorage.setItem("gg_cart", JSON.stringify(items));
  }, [items]);

  const total = useMemo(()=> items.reduce((s, it)=> s + it.price * it.qty, 0), [items]);

  const add = (product, selection) => {
    const key = `${product.id}-${selection.size||""}-${selection.color||""}`;
    setItems(prev=>{
      const i = prev.findIndex(x=>x.key===key);
      if (i>=0){
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + selection.qty };
        return next;
      }
      return [...prev, {
        key, id: product.id, name: product.name, image: product.image,
        price: product.price, size: selection.size||null, color: selection.color||null, qty: selection.qty
      }];
    });
  };

  const remove = (key)=> setItems(prev=> prev.filter(x=>x.key!==key));
  const updateQty = (key, qty)=> setItems(prev=> prev.map(x=> x.key===key? {...x, qty: Math.max(1, qty)}: x));
  const clear = ()=> setItems([]);

  const value = { items, total, add, remove, updateQty, clear };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const useCart = ()=> useContext(CartCtx);
