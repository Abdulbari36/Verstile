import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-black tracking-[0.3em] text-black">VERSTILE</Link>
        <nav className="hidden gap-6 text-sm font-medium text-black/70 md:flex">
          <Link to="/" className="hover:text-black">Home</Link>
          <Link to="/shop" className="hover:text-black">Shop</Link>
          <Link to="/about" className="hover:text-black">About</Link>
          <Link to="/contact" className="hover:text-black">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="rounded-full border border-black px-3 py-2 text-sm font-semibold">Login</Link>
          <Link to="/cart" className="rounded-full bg-black px-3 py-2 text-sm font-semibold text-white">Cart ({cartCount})</Link>
        </div>
      </div>
    </header>
  );
}
