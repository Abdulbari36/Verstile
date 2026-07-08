import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [size, setSize] = useState('M');
  const [color, setColor] = useState('Black');
  const [quantity, setQuantity] = useState(1);

  const product = useMemo(() => productsData.find((item) => item.id === Number(id)), [id]);
  const related = useMemo(() => productsData.filter((item) => item.id !== Number(id)).slice(0, 3), [id]);

  if (!product) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center">Product not found.</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <img src={product.images?.[selectedImage] || product.image} alt={product.name} className="h-[480px] w-full rounded-[2rem] object-cover" />
          <div className="mt-4 flex gap-3">
            {(product.images || [product.image]).map((image, index) => (
              <button key={image} onClick={() => setSelectedImage(index)} className={`h-20 w-20 overflow-hidden rounded-2xl border ${selectedImage === index ? 'border-black' : 'border-black/10'}`}>
                <img src={image} alt="thumbnail" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-black/60">{product.category}</p>
          <h1 className="mt-2 text-3xl font-black">{product.name}</h1>
          <p className="mt-4 text-black/70">{product.description}</p>
          <div className="mt-6 text-2xl font-bold">₹{product.price}</div>
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Size</span>
              <select className="w-full rounded-full border border-black/10 px-3 py-2" value={size} onChange={(e) => setSize(e.target.value)}>
                {product.sizes.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Color</span>
              <select className="w-full rounded-full border border-black/10 px-3 py-2" value={color} onChange={(e) => setColor(e.target.value)}>
                {product.colors.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Quantity</span>
              <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-24 rounded-full border border-black/10 px-3 py-2" />
            </label>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => addToCart(product, size, color)} className="rounded-full bg-black px-6 py-3 font-semibold text-white">Add to Cart</button>
            <Link to="/checkout" className="rounded-full border border-black px-6 py-3 font-semibold">Buy Now</Link>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold">Related Products</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {related.map((item) => <Link key={item.id} to={`/product/${item.id}`} className="rounded-[2rem] border border-black/10 bg-white p-4 shadow-sm"><img src={item.image} alt={item.name} className="h-48 w-full rounded-[1.2rem] object-cover" /><h3 className="mt-3 font-semibold">{item.name}</h3><p className="text-sm text-black/60">₹{item.price}</p></Link>)}
        </div>
      </section>
    </div>
  );
}
