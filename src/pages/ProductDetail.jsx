import { useParams } from "react-router-dom";
import { PRODUCTS } from "../data/products.js";
import { useMemo, useState } from "react";
import { useCart } from "../state/cart.jsx";

export default function ProductDetail(){
  const { id } = useParams();
  const product = useMemo(()=> PRODUCTS.find(p=>p.id===id), [id]);
  const { add } = useCart();
  const [size, setSize] = useState(product?.sizes?.[0] || null);
  const [color, setColor] = useState(product?.colors?.[0] || null);
  const [qty, setQty] = useState(1);

  if(!product){
    return <div className="container-px mx-auto py-10">Product not found.</div>
  }

  const addToCart = ()=> add(product, { size, color, qty });

  return (
    <div className="container-px mx-auto py-8 grid lg:grid-cols-2 gap-8">
      <div className="card overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-[420px] object-cover" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-amber-900">{product.name}</h1>
        <div className="mt-1 text-amber-700">₹{product.price}</div>
        <p className="mt-3 text-amber-900/90">{product.description}</p>

        {product.sizes?.length>0 && (
          <div className="mt-4">
            <div className="font-medium text-amber-900">Size (Murti height)</div>
            <div className="flex flex-wrap gap-2 mt-2">
              {product.sizes.map(s=>(
                <button key={s} onClick={()=>setSize(s)} className={`btn ${size===s?"btn-primary":"btn-ghost"}`}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {product.colors?.length>0 && (
          <div className="mt-4">
            <div className="font-medium text-amber-900">Color</div>
            <div className="flex flex-wrap gap-2 mt-2">
              {product.colors.map(c=>(
                <button key={c} onClick={()=>setColor(c)} className={`btn ${color===c?"btn-primary":"btn-ghost"}`}>{c}</button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center gap-3">
          <label className="text-amber-900">Qty</label>
          <input type="number" min="1" value={qty} onChange={e=>setQty(parseInt(e.target.value||"1"))}
            className="w-20 rounded-xl border border-amber-300 px-3 py-2"/>
          <button onClick={addToCart} className="btn btn-primary">Add to Cart</button>
        </div>
        <div id="size" className="mt-6 text-sm text-amber-800">
          <strong>Size Guide:</strong> Choose by idol height (inches). Dress is adjustable with tie-backs.
        </div>
        <div id="shipping" className="mt-2 text-sm text-amber-800">
          <strong>Shipping:</strong> Ships in 24–48 hrs • Free delivery over ₹999 • Easy returns in 7 days.
        </div>
      </div>
    </div>
  );
}
