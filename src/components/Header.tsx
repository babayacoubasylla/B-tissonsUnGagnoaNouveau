const Header = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#061a34]/85 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#accueil" className="text-lg font-black tracking-tight sm:text-2xl">
          Bâtissons Un Gagnoa Nouveau
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
          <a href="#vision" className="transition hover:text-white">Vision</a>
          <a href="#programme" className="transition hover:text-white">Programme</a>
          <a href="#gagnoa-ecoute" className="transition hover:text-white">Gagnoa Ecoute</a>
        </div>
        <a
          href="https://www.facebook.com/profile.php?id=61550480422410"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0b3f8a] transition hover:bg-[#f6c343] hover:text-[#061a34]"
        >
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22C18.34 21.24 22 17.08 22 12.06Z" />
          </svg>
          <span>Suivre</span>
        </a>
      </nav>
    </header>
  );
};

export default Header;
