export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl border border-purple-500/30 bg-purple-950/20 p-10 shadow-2xl shadow-purple-900/30">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-purple-300">
            Shadow Perps
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Private Perpetuals Trading
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-300">
            A Solana-based perps concept using Arcium-style confidential
            compute to keep positions, liquidation checks, and order flow
            private until final settlement.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-full bg-purple-500 px-6 py-3 font-semibold text-white">
              Launch App
            </button>
            <button className="rounded-full border border-purple-400 px-6 py-3 font-semibold text-purple-200">
              View Docs
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {[
            "Encrypted Positions",
            "Private Liquidations",
            "Confidential Order Flow",
            "Anti Copy-Trading",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <h3 className="font-semibold text-purple-200">{item}</h3>
              <p className="mt-2 text-sm text-gray-400">
                Built for traders who do not want their strategy exposed before
                execution.
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">BTC-PERP</h2>
              <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-300">
                MPC Protected
              </span>
            </div>

            <div className="h-72 rounded-2xl bg-gradient-to-br from-purple-900/40 to-black p-6">
              <div className="h-full rounded-xl border border-purple-500/20 bg-black/30" />
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-6">
            <h2 className="text-xl font-semibold">Encrypted Execution</h2>
            <p className="mt-2 text-sm text-gray-400">
              Position size, direction, and liquidation thresholds are treated
              as encrypted inputs before final settlement.
            </p>

            <div className="mt-6 space-y-4">
              <input
                className="w-full rounded-xl border border-white/10 bg-black p-4"
                placeholder="Position size"
              />
              <div className="grid grid-cols-2 gap-3">
                <button className="rounded-xl bg-green-500/20 p-4 text-green-300">
                  Long
                </button>
                <button className="rounded-xl bg-red-500/20 p-4 text-red-300">
                  Short
                </button>
              </div>
              <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-4 text-purple-200">
                Encrypted Execution Active
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Architecture</h2>
          <p className="mt-4 max-w-3xl text-gray-300">
            Shadow Perps uses Solana as the settlement layer while confidential
            trading logic is designed around Arcium MPC. Orders can be computed
            privately, liquidation checks can happen without exposing trader
            intent, and only final public outcomes are settled onchain.
          </p>
        </div>
      </section>
    </main>
  );
}