import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cartItems, subtotal } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const shipping = subtotal > 0 ? 199 : 0;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="mb-2 block text-sm font-semibold">Name</span><input className="w-full rounded-full border border-black/10 px-3 py-2" required /></label>
            <label className="block"><span className="mb-2 block text-sm font-semibold">Email</span><input type="email" className="w-full rounded-full border border-black/10 px-3 py-2" required /></label>
          </div>
          <label className="mt-4 block"><span className="mb-2 block text-sm font-semibold">Phone</span><input className="w-full rounded-full border border-black/10 px-3 py-2" required /></label>
          <label className="mt-4 block"><span className="mb-2 block text-sm font-semibold">Address</span><textarea className="w-full rounded-[1.2rem] border border-black/10 px-3 py-2" rows="4" required /></label>
          <div className="mt-4">
            <span className="mb-2 block text-sm font-semibold">Payment Method</span>
            <select className="w-full rounded-full border border-black/10 px-3 py-2">
              <option>Cash on Delivery</option>
              <option>Card</option>
            </select>
          </div>
          <button className="mt-6 rounded-full bg-black px-6 py-3 font-semibold text-white">Place Order</button>
          {submitted && <p className="mt-4 text-sm font-semibold text-green-600">Order placed successfully. Thank you for shopping with VERSTILE.</p>}
        </form>
        <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Order Summary</h2>
          <div className="mt-6 space-y-3 text-sm">
            {cartItems.map((item) => <div key={`${item.id}-${item.size}-${item.color}`} className="flex justify-between"><span>{item.name} × {item.quantity}</span><span>₹{item.price * item.quantity}</span></div>)}
            <div className="flex justify-between border-t border-black/10 pt-3"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>₹{shipping}</span></div>
            <div className="flex justify-between text-base font-semibold"><span>Total</span><span>₹{total}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
