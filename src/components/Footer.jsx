export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-black py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-xl font-black tracking-[0.2em]">VERSTILE</h3>
          <p className="mt-3 text-sm text-white/70">Modern fashion for everyday expression.</p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Follow</h4>
          <div className="mt-3 flex gap-3 text-sm text-white/70">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">TikTok</a>
            <a href="#" className="hover:text-white">X</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
