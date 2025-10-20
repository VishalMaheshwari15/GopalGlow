import { useCart } from "../state/cart.jsx";
import { useState } from "react";

export default function Checkout(){
  const { items, total, clear } = useCart();
  const [placed, setPlaced] = useState(false);

  const handlePlace = (e)=>{
    e.preventDefault();
    setPlaced(true);
    clear();
  };

  if(placed){
    return (
      <div className="container-px mx-auto py-10 text-center">
        <h1 className="text-2xl font-bold text-amber-900">Thank you!</h1>
        <p className="mt-2 text-amber-700">Order received. We will contact you on WhatsApp for confirmation.</p>
      </div>
    )
  }

  return (
    <div className="container-px mx-auto py-8 grid lg:grid-cols-3 gap-6">
      <form className="card p-4 lg:col-span-2" onSubmit={handlePlace}>
        <div className="font-semibold text-amber-900">Shipping Details</div>
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <input required placeholder="Full Name" className="rounded-xl border border-amber-300 px-3 py-2"/>
          <input required placeholder="Phone / WhatsApp" className="rounded-xl border border-amber-300 px-3 py-2"/>
          <input required placeholder="Address Line 1" className="rounded-xl border border-amber-300 px-3 py-2 sm:col-span-2"/>
          <input placeholder="Address Line 2" className="rounded-xl border border-amber-300 px-3 py-2 sm:col-span-2"/>
          <input required placeholder="City" className="rounded-xl border border-amber-300 px-3 py-2"/>
          <input required placeholder="Pincode" className="rounded-xl border border-amber-300 px-3 py-2"/>
        </div>

        <div className="font-semibold text-amber-900 mt-6">Payment</div>
        <div className="mt-2 text-sm text-amber-800">Demo only: Cash on Delivery / UPI on WhatsApp after confirmation.</div>

        <button type="submit" className="btn btn-primary mt-4 w-full sm:w-auto">Place Order</button>
      </form>

      <div className="card p-4 h-max">
        <div className="font-semibold text-amber-900">Your Order</div>
        <ul className="mt-2 space-y-2 text-amber-900">
          {items.map(it=> (<li key={it.key} className="flex justify-between"><span>{it.name} × {it.qty}</span><span>₹{it.qty*it.price}</span></li>))}
        </ul>
        <div className="flex justify-between font-semibold text-amber-900 mt-3">
          <span>Total</span><span>₹{total}</span>
        </div>
        <div className="text-xs text-amber-700 mt-2">Free shipping above ₹999</div>
      </div>
    </div>
  );
}
