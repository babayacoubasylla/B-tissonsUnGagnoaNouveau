const pillars = [
  { title: "Fils du Pays Protecteur", description: "Ancrage local et respect des traditions." },
  { title: "Bâtisseur Réaliste", description: "Compétence technique, projets de développement concrets." },
  { title: "Homme du Peuple", description: "Proximité physique sur le terrain, écoute." },
  { title: "Rassembleur Pacifique", description: "Cohésion sociale entre toutes les communautés." },
];

const Pillars = () => {
  return (
    <section className="bg-[#f8f4ea] py-24" id="vision">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="section-kicker">Vision</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#061a34] sm:text-5xl">
            Quatre engagements lisibles pour Gagnoa.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#4d5a6a]">
            La plateforme met en avant une image de proximite, de respect des traditions et de solutions concretes pour les quartiers, les villages et les communautes.
          </p>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <article key={index} className="pillar-line border-l-2 border-[#d6a51e] pl-5">
              <span className="text-sm font-black text-[#d6a51e]">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-black text-[#061a34]">{pillar.title}</h3>
              <p className="mt-3 leading-7 text-[#5c6877]">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;