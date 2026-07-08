import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

export default function Shop() {
  const [category, setCategory] = useState('All');
  const [size, setSize] = useState('All');
  const [price, setPrice] = useState(5000);
  const [sort, setSort] = useState('featured');

  const filteredProducts = useMemo(() => {
    let items = [...productsData];
    if (category !== 'All') items = items.filter((p) => p.category === category);
    if (size !== 'All') items = items.filter((p) => p.sizes.includes(size));
    items = items.filter((p) => p.price <= price);
    if (sort === 'low') items.sort((a, b) => a.price - b.price);
    if (sort === 'high') items.sort((a, b) => b.price - a.price);
    if (sort === 'new') items.sort((a, b) => b.id - a.id);
    return items;
  }, [category, size, price, sort]);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[280px,1fr] lg:px-8">
      <aside className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Filters</h2>
        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Category</span>
            <select className="w-full rounded-full border border-black/10 px-3 py-2" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="All">All</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Size</span>
            <select className="w-full rounded-full border border-black/10 px-3 py-2" value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="All">All</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Max Price: ₹{price}</span>
            <input type="range" min="1500" max="5000" step="100" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Sort</span>
            <select className="w-full rounded-full border border-black/10 px-3 py-2" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="new">Newest</option>
            </select>
          </label>
        </div>
      </aside>
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">All Products</h2>
          <p className="text-sm text-black/60">{filteredProducts.length} items</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
}
