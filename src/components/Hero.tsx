import { useEffect, useState, useCallback } from 'react';

const heroImages = [
  '/images/gagnoa-1.jpg',
  '/images/gagnoa-2.jpg',
  '/images/gagnoa-3.jpg',
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Fonction pour aller à l'image suivante
  const nextImage = useCallback(() => {
    setCurrentImage((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
  }, []);

  // Fonction pour aller à l'image précédente
  const prevImage = useCallback(() => {
    setCurrentImage((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
  }, []);

  // Défilement automatique
  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      nextImage();
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused, nextImage]);

  // Aller à une image spécifique
  const goToImage = (index: number) => {
    setCurrentImage(index);
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen overflow-hidden bg-[#061a34] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Images du slider */}
      {heroImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <img
            src={image}
            alt={`Gagnoa - Image ${index + 1}`}
            className="h-full w-full object-cover opacity-55"
            onError={(e) => {
              // Si l'image ne charge pas, on cache l'élément
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      ))}

      {/* Overlay dégradé */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061a34] via-[#061a34]/80 to-[#061a34]/20" />

      {/* Boutons navigation gauche/droite */}
      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 border border-white/20"
        aria-label="Image précédente"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 border border-white/20"
        aria-label="Image suivante"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Indicateurs (dots) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToImage(index)}
            className={`h-2 rounded-full transition-all duration-300 ${index === currentImage
                ? 'bg-[#f6c343] w-8'
                : 'bg-white/40 w-2 hover:bg-white/60'
              }`}
            aria-label={`Aller à l'image ${index + 1}`}
          />
        ))}
      </div>

      {/* Compteur d'images (optionnel) */}
      <div className="absolute bottom-8 right-8 z-20 text-sm font-medium text-white/60 bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">
        {currentImage + 1} / {heroImages.length}
      </div>

      {/* Contenu texte */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 py-32 lg:px-8">
        <div className="hero-copy max-w-3xl pt-12">
          <p className="mb-5 text-base font-bold uppercase tracking-[0.24em] text-[#f6c343]">
            Bâtissons Un Gagnoa Nouveau
          </p>

          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Une commune ecoutee, un avenir construit.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            Une plateforme officielle pour partager la vision, recevoir les propositions des habitants et relayer les actions de terrain dans toute la region du Goh.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#gagnoa-ecoute"
              className="inline-flex items-center justify-center rounded-full bg-[#f6c343] px-7 py-4 text-base font-black text-[#061a34] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Donner une proposition
            </a>

            <a
              href="#programme"
              className="inline-flex items-center justify-center rounded-full border border-white/45 px-7 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Lire le programme
            </a>
          </div>

          <p className="mt-8 text-sm font-semibold text-white/60">
            Ancrage local. Ecoute directe. Cohesion sociale.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;