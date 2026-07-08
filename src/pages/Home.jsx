import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

export default function Home() {
  const featured = productsData.slice(0, 4);

  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-black/60">Wear Your Style</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">Modern streetwear for bold everyday dressing.</h1>
          <p className="mt-5 max-w-xl text-lg text-black/70">Discover premium apparel for men and women crafted with clean lines, comfort, and confidence.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/shop" className="rounded-full bg-black px-6 py-3 font-semibold text-white">Shop Now</Link>
            <Link to="/about" className="rounded-full border border-black px-6 py-3 font-semibold">Our Story</Link>
          </div>
        </div>
        <div className="rounded-[2rem] border border-black/10 bg-[#f5efe6] p-4">
          <img src="/images/jacket.svg" alt="VERSTILE fashion" className="h-[420px] w-full rounded-[1.5rem] object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link to="/shop" className="text-sm font-semibold text-black/70">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-black px-6 py-10 text-white sm:px-8">
          <h2 className="text-2xl font-bold">New Arrivals</h2>
          <p className="mt-3 max-w-2xl text-white/70">Fresh drops designed for the season ahead. Shop the latest essentials now.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-black/10 bg-white p-8 text-center">
          <h2 className="text-2xl font-bold">Join the VERSTILE Newsletter</h2>
          <p className="mx-auto mt-3 max-w-2xl text-black/60">Get first access to launches, exclusive offers, and styling drops.</p>
          <form className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input className="flex-1 rounded-full border border-black/10 px-4 py-3" placeholder="Enter your email" />
            <button className="rounded-full bg-black px-6 py-3 font-semibold text-white">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
