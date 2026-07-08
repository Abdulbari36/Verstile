export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm lg:grid-cols-[1fr,0.9fr]">
        <div>
          <h1 className="text-3xl font-black">Contact VERSTILE</h1>
          <p className="mt-4 text-black/70">Questions about fit, orders, or collaborations? We’d love to hear from you.</p>
          <form className="mt-6 space-y-4">
            <input className="w-full rounded-full border border-black/10 px-3 py-2" placeholder="Name" />
            <input className="w-full rounded-full border border-black/10 px-3 py-2" placeholder="Email" />
            <textarea className="w-full rounded-[1.2rem] border border-black/10 px-3 py-2" rows="4" placeholder="Message" />
            <button className="rounded-full bg-black px-6 py-3 font-semibold text-white">Send Message</button>
          </form>
        </div>
        <div className="rounded-[2rem] bg-black p-8 text-white">
          <h2 className="text-xl font-bold">Stay Connected</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li>Email: hello@verstile.com</li>
            <li>Instagram: @verstile</li>
            <li>WhatsApp: +91 99999 99999</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
