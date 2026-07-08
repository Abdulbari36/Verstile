import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
      <img src={product.image} alt={product.name} className="h-64 w-full object-cover" />
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <span className="text-sm font-semibold text-black/70">{product.category}</span>
        </div>
        <p className="mt-2 text-sm text-black/60">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold">₹{product.price}</span>
          <div className="flex gap-2">
            <button onClick={() => addToCart(product)} className="rounded-full bg-black px-3 py-2 text-sm font-semibold text-white">Add</button>
            <Link to={`/product/${product.id}`} className="rounded-full border border-black px-3 py-2 text-sm font-semibold">View</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
