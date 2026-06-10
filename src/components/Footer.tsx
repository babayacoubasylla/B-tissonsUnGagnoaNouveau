const Footer = () => {
  return (
    <footer className="bg-[#061a34] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="text-xl font-black">Ensemble pour Gagnoa</p>
          <p className="mt-2 text-sm text-white/60">&copy; {new Date().getFullYear()} Plateforme officielle. Tous droits reserves.</p>
        </div>
        <div className="flex items-center gap-5 text-sm font-bold text-white/75">
          <a href="#gagnoa-ecoute" className="hover:text-white">Contact</a>
          <a href="https://facebook.com/candidat" target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook officiel</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;