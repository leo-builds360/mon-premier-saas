export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-12">
      
      <h1 className="text-5xl font-bold mb-6">
        Mon Premier SaaS
      </h1>

      <p className="text-zinc-400 mb-12 text-center max-w-xl">
        Une application moderne construite avec Next.js, Windsurf et Vercel.
      </p>

      <section className="grid md:grid-cols-3 gap-6 w-full max-w-5xl">
        
        <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-900">
          <h2 className="text-2xl font-semibold mb-4">Starter</h2>
          <p className="text-4xl font-bold mb-6">9€</p>
          <ul className="space-y-2 text-zinc-400 mb-8">
            <li>✓ 1 projet</li>
            <li>✓ Support email</li>
            <li>✓ Accès basique</li>
          </ul>
          <button className="w-full bg-white text-black py-3 rounded-xl font-medium">
            Choisir
          </button>
        </div>

        <div className="border border-blue-500 rounded-2xl p-8 bg-zinc-900">
          <h2 className="text-2xl font-semibold mb-4">Pro</h2>
          <p className="text-4xl font-bold mb-6">29€</p>
          <ul className="space-y-2 text-zinc-400 mb-8">
            <li>✓ Projets illimités</li>
            <li>✓ API access</li>
            <li>✓ Support prioritaire</li>
          </ul>
          <button className="w-full bg-blue-500 py-3 rounded-xl font-medium">
            Commencer
          </button>
        </div>

        <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-900">
          <h2 className="text-2xl font-semibold mb-4">Entreprise</h2>
          <p className="text-4xl font-bold mb-6">99€</p>
          <ul className="space-y-2 text-zinc-400 mb-8">
            <li>✓ Équipe complète</li>
            <li>✓ Analytics</li>
            <li>✓ Support dédié</li>
          </ul>
          <button className="w-full bg-white text-black py-3 rounded-xl font-medium">
            Contacter
          </button>
        </div>

      </section>

    </main>
  );
}