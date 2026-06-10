const GagnoaEcoute = () => {
  return (
    <section className="bg-white py-24" id="gagnoa-ecoute">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="section-kicker">Gagnoa Ecoute</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#061a34] sm:text-5xl">
            Une boite a suggestions directe pour les habitants.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#4d5a6a]">
            Les messages peuvent etre classes par quartier, theme et urgence dans le back-office de l'equipe de campagne.
          </p>
        </div>
        <form className="interactive-panel space-y-5 bg-[#061a34] p-6 text-white sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-bold">
              Nom
              <input className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/45 focus:border-[#f6c343]" placeholder="Votre nom" />
            </label>
            <label className="block text-sm font-bold">
              Quartier ou village
              <input className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/45 focus:border-[#f6c343]" placeholder="Ex: Garahio" />
            </label>
          </div>
          <label className="block text-sm font-bold">
            Message
            <textarea className="mt-2 min-h-36 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/45 focus:border-[#f6c343]" placeholder="Votre proposition pour Gagnoa..."></textarea>
          </label>
          <button className="w-full rounded-full bg-[#f6c343] py-4 font-black text-[#061a34] transition hover:bg-white">
            Envoyer la proposition
          </button>
        </form>
      </div>
    </section>
  );
};

export default GagnoaEcoute;