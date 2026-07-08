import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cartItems, subtotal } = useCart();
  const shipping = subtotal > 0 ? 199 : 0;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black">Your Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-4">
          {cartItems.length === 0 ? <div className="rounded-[2rem] border border-black/10 bg-white p-8 text-center">Your cart is empty.</div> : cartItems.map((item) => <CartItem key={`${item.id}-${item.size}-${item.color}`} item={item} />)}
        </div>
        <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Order Summary</h2>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>₹{shipping}</span></div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold"><span>Total</span><span>₹{total}</span></div>
          </div>
          <Link to="/checkout" className="mt-8 block rounded-full bg-black px-6 py-3 text-center font-semibold text-white">Proceed to Checkout</Link>
        </div>
      </div>
    </div>
  );
}
