import { Link } from "react-router-dom";
import { useCart } from "../state/cart.jsx";

export default function CartPage(){
  const { items, total, remove, updateQty, clear } = useCart();

  if(items.length===0){
    return (
      <div className="container-px mx-auto py-10 text-center">
        <h1 className="text-2xl font-bold text-amber-900">Your Cart is Empty</h1>
        <p className="mt-2 text-amber-700">Add some divine sparkle for Gopal ji!</p>
        <Link to="/" className="btn btn-primary mt-4">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto py-8 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        {items.map(it=>(
          <div key={it.key} className="card p-4 flex gap-4 items-center">
            <img src={it.image} className="h-20 w-20 rounded-lg object-cover" />
            <div className="flex-1">
              <div className="font-semibold text-amber-900">{it.name}</div>
              <div className="text-sm text-amber-800">₹{it.price} • {it.size||""} {it.color?`• ${it.color}`:""}</div>
              <div className="flex items-center gap-2 mt-2">
                <input type="number" min="1" value={it.qty} onChange={e=>updateQty(it.key, parseInt(e.target.value||"1"))}
                  className="w-20 rounded-xl border border-amber-300 px-3 py-2"/>
                <button onClick={()=>remove(it.key)} className="btn btn-ghost">Remove</button>
              </div>
            </div>
            <div className="font-semibold text-amber-900">₹{it.qty * it.price}</div>
          </div>
        ))}
      </div>
      <div className="card p-4 h-max">
        <div className="font-semibold text-amber-900">Order Summary</div>
        <div className="flex justify-between mt-2 text-amber-800">
          <span>Subtotal</span><span>₹{total}</span>
        </div>
        <div className="flex justify-between text-amber-800">
          <span>Shipping</span><span>₹{total>=999?0:79}</span>
        </div>
        <div className="flex justify-between font-semibold text-amber-900 mt-2">
          <span>Total</span><span>₹{total + (total>=999?0:79)}</span>
        </div>
        <Link to="/checkout" className="btn btn-primary w-full mt-4">Checkout</Link>
        <button onClick={clear} className="btn btn-ghost w-full mt-2">Clear Cart</button>
      </div>
    </div>
  );
}
