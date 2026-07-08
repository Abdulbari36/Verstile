export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm lg:grid-cols-[1fr,0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-black/60">About VERSTILE</p>
          <h1 className="mt-3 text-3xl font-black">Built for people who dress with intention.</h1>
          <p className="mt-5 text-black/70">VERSTILE is a modern fashion label rooted in everyday comfort, clean silhouettes, and premium materials. We believe clothing should feel effortless and expressive at the same time.</p>
        </div>
        <div className="rounded-[2rem] bg-[#f5efe6] p-8">
          <h2 className="text-xl font-bold">Our Values</h2>
          <ul className="mt-4 space-y-3 text-sm text-black/70">
            <li>• Premium quality essentials</li>
            <li>• Minimal and timeless design</li>
            <li>• Comfort-first fit</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
