import Header from './components/Header';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import GagnoaEcoute from './components/GagnoaEcoute';
import Footer from './components/Footer';

const programItems = [
  'Jeunesse: formation courte, numerique utile et accompagnement des initiatives locales.',
  'Femmes: autonomisation economique, cooperatives et acces facilite aux opportunites.',
  'Quartiers: priorites remontees par les habitants, suivies publiquement et mises a jour.',
];

function App() {
  return (
    <div className="min-h-screen bg-white text-[#061a34]">
      <Header />
      <main>
        <Hero />
        <Pillars />
        <section id="programme" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <p className="section-kicker">Programme</p>
            <div className="mt-3 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Des priorites simples, suivies et partagees.
              </h2>
              <div className="divide-y divide-[#e8dfca] border-y border-[#e8dfca]">
                {programItems.map((item, index) => (
                  <p key={item} className="program-row py-7 text-lg leading-8 text-[#4d5a6a]">
                    <span className="mr-5 font-black text-[#d6a51e]">0{index + 1}</span>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
        <GagnoaEcoute />
        <section className="bg-[#f8f4ea] py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="facebook-strip flex flex-col gap-6 bg-[#0b3f8a] p-7 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[#f6c343]">Facebook officiel</p>
                <h2 className="mt-3 text-3xl font-black">Suivez les directs, les tournees et les comptes rendus.</h2>
              </div>
              <a href="https://facebook.com/candidat" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 justify-center rounded-full bg-white px-6 py-3 font-black text-[#0b3f8a] transition hover:bg-[#f6c343] hover:text-[#061a34]">
                Ouvrir Facebook
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App;