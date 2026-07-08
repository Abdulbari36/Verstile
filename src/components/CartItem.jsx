import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-black/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-4">
        <img src={item.image} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" />
        <div>
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-sm text-black/60">Size: {item.size} • Color: {item.color}</p>
          <p className="mt-2 font-semibold">₹{item.price}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => updateQuantity(item.id, item.size, item.color, -1)} className="rounded-full border px-3 py-1">−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.size, item.color, 1)} className="rounded-full border px-3 py-1">+</button>
        <button onClick={() => removeFromCart(item.id, item.size, item.color)} className="rounded-full bg-black px-3 py-1 text-sm text-white">Remove</button>
      </div>
    </div>
  );
}
