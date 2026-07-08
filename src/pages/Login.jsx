import { useState } from 'react';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(mode === 'login' ? 'Login successful. Welcome back to VERSTILE.' : 'Account created. Welcome to VERSTILE.');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm lg:grid-cols-[1fr,0.9fr]">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h1 className="text-3xl font-black">{mode === 'login' ? 'Login' : 'Create Account'}</h1>
          <input className="w-full rounded-full border border-black/10 px-3 py-2" placeholder="Email" required />
          <input className="w-full rounded-full border border-black/10 px-3 py-2" type="password" placeholder="Password" required />
          <button className="rounded-full bg-black px-6 py-3 font-semibold text-white">{mode === 'login' ? 'Login' : 'Sign Up'}</button>
          <p className="text-sm text-black/60">{message}</p>
        </form>
        <div className="rounded-[2rem] bg-black p-8 text-white">
          <h2 className="text-2xl font-bold">Why VERSTILE?</h2>
          <p className="mt-4 text-white/70">Track orders, save favorites, and get access to exclusive drops.</p>
          <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="mt-6 rounded-full border border-white px-5 py-2 font-semibold">{mode === 'login' ? 'Create an account' : 'Back to login'}</button>
        </div>
      </div>
    </div>
  );
}
