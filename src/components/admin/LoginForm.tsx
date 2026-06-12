import { useState } from "react";

export default function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        credentials: "include",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Login fehlgeschlagen");
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login fehlgeschlagen");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="flex min-h-screen items-center justify-center px-6">
        <form
          onSubmit={submit}
          className="w-full max-w-sm rounded-3xl border border-white/10 bg-neutral-900 p-8 shadow-2xl"
        >
          <div className="mb-8 text-center">
            <span className="font-display text-3xl tracking-[0.2em]">SKALERO</span>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">CMS Login</p>
          </div>

          <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
            Passwort
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-neutral-950 px-4 text-sm text-white focus:border-orange/60 focus:outline-none"
          />

          {error && (
            <p className="mt-3 rounded-lg bg-red-950/40 px-3 py-2 text-xs text-red-300 ring-1 ring-red-900/40">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || !password}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent-gradient text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(234,88,12,0.6)] transition-all hover:shadow-[0_15px_40px_-10px_rgba(234,88,12,0.8)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Anmelden …" : "Anmelden"}
          </button>
        </form>
      </div>
    </div>
  );
}
