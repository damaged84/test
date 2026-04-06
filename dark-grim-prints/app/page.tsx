export default function Page() {
  const factions = [
    "Alle Fraktionen",
    "Space Marines",
    "Black Templars",
    "Blood Angels",
    "Dark Angels",
    "Space Wolves",
    "Deathwatch",
    "Grey Knights",
    "Adeptus Custodes",
    "Sisters of Silence",
    "Adeptus Mechanicus",
    "Astra Militarum",
    "Imperial Knights",
    "Chaos Space Marines",
    "Death Guard",
    "Thousand Sons",
    "World Eaters",
    "Chaos Knights",
    "Chaos Daemons",
    "Aeldari",
    "Drukhari",
    "Harlequins",
    "Ynnari",
    "Necrons",
    "Orks",
    "Tyranids",
    "Genestealer Cults",
    "Tau Empire",
    "Leagues of Votann",
  ];

  const categories = ["Alle Typen", "Miniaturen", "Bits & Umbauten", "Sonderanfertigungen"];

  const shopItems = [
    {
      name: "Custodes Guardian Squad",
      faction: "Adeptus Custodes",
      category: "Miniaturen",
      text: "Eliteeinheit mit maximaler Detailtiefe und edlem Finish.",
    },
    {
      name: "Custodes Shoulder Set",
      faction: "Adeptus Custodes",
      category: "Bits & Umbauten",
      text: "Schulterpanzer und Verzierungen für Umbauten.",
    },
    {
      name: "Tyranid Alpha Brood",
      faction: "Tyranids",
      category: "Miniaturen",
      text: "Aggressive Bioform mit starken Details.",
    },
    {
      name: "Necron Relic Core",
      faction: "Necrons",
      category: "Sonderanfertigungen",
      text: "Individueller Resin-Druck für spezielle Vitrinen- und Umbauprojekte.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-yellow-100">
      <section className="border-b border-yellow-700/30 bg-gradient-to-b from-black to-yellow-950/30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-2xl font-bold tracking-[0.2em] text-yellow-400">DARK GRIM PRINTS</p>
            <p className="text-xs text-yellow-500">Adeptus Custodes Resin Forge</p>
          </div>
          <a href="#shop" className="rounded-xl bg-yellow-500 px-4 py-2 font-semibold text-black transition hover:bg-yellow-400">
            Shop
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2">
        <div>
          <span className="inline-block rounded-full border border-yellow-700 bg-yellow-900/30 px-4 py-2 text-sm text-yellow-300">
            Custodes Qualität – Goldstandard Resin Druck
          </span>
          <h1 className="mt-5 text-5xl font-bold leading-tight text-yellow-300 md:text-6xl">
            Resin Druck auf Custodes Niveau
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-yellow-100/80">
            Maximale Präzision für Warhammer 40K Modelle. Perfekt für Elite-Armeen, Charaktere,
            Bits, Umbauten und hochwertige Sonderanfertigungen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="rounded-xl bg-yellow-500 px-5 py-3 font-semibold text-black transition hover:bg-yellow-400">
              Jetzt bestellen
            </a>
            <a href="#preisrechner" className="rounded-xl border border-yellow-700 px-5 py-3 font-semibold text-yellow-200 transition hover:bg-yellow-950/40">
              Preis prüfen
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-yellow-700/50 bg-gradient-to-br from-yellow-900/20 to-black p-8 shadow-2xl shadow-yellow-950/20">
          <h2 className="text-2xl font-semibold text-yellow-300">Elite Druck</h2>
          <ul className="mt-4 space-y-3 text-yellow-100/80">
            <li>• Feinste Details für Miniaturen und Charaktermodelle</li>
            <li>• Saubere Supports und optimierte Ausrichtung</li>
            <li>• Kontrolle vor dem Druck statt blindem Durchlaufen</li>
            <li>• Premium-Look passend zu Custodes und Vitrinenprojekten</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-10">
        <h2 className="mb-6 text-3xl font-bold text-yellow-300">Fraktionen</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {factions.slice(1).map((faction) => (
            <div key={faction} className="rounded-2xl border border-yellow-700/50 bg-black/60 p-4 text-center text-yellow-100/90">
              {faction}
            </div>
          ))}
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-yellow-300">Shop</h2>
          <p className="mt-2 text-yellow-100/70">
            Beispielansicht für Produkte. Filter und dynamische Suche können später leicht ergänzt werden.
          </p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <select className="rounded-xl border border-yellow-700 bg-black px-4 py-3 text-yellow-100 outline-none">
            {factions.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>

          <select className="rounded-xl border border-yellow-700 bg-black px-4 py-3 text-yellow-100 outline-none">
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <input
            placeholder="Suche..."
            className="rounded-xl border border-yellow-700 bg-black px-4 py-3 text-yellow-100 outline-none placeholder:text-yellow-700"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {shopItems.map((item) => (
            <div key={item.name} className="rounded-3xl border border-yellow-700/50 bg-black p-5 shadow-lg">
              <p className="text-xs uppercase tracking-[0.15em] text-yellow-500">{item.faction}</p>
              <h3 className="mt-2 text-xl font-semibold text-yellow-200">{item.name}</h3>
              <p className="mt-1 inline-block rounded-full border border-yellow-800 px-3 py-1 text-xs text-yellow-400">
                {item.category}
              </p>
              <p className="mt-4 text-sm text-yellow-100/75">{item.text}</p>
              <button className="mt-5 rounded-xl bg-yellow-500 px-4 py-2 font-semibold text-black transition hover:bg-yellow-400">
                Ansehen
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="preisrechner" className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-3xl border border-yellow-700/50 bg-black p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-yellow-300">Preisrechner</h2>
            <p className="mt-3 text-yellow-100/75">
              Diese Demo zeigt das Layout. Die echte Berechnung kann im nächsten Schritt per Formular und STL-Upload ergänzt werden.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <input type="number" defaultValue="25" className="rounded-xl border border-yellow-700 bg-black px-4 py-3 text-yellow-100 outline-none" placeholder="Volumen" />
              <input type="number" defaultValue="60" className="rounded-xl border border-yellow-700 bg-black px-4 py-3 text-yellow-100 outline-none" placeholder="Höhe" />
            </div>
            <p className="mt-5 text-lg text-yellow-200">Beispielpreis: 11,25 €</p>
          </div>

          <div className="rounded-3xl border border-yellow-700/50 bg-black p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-yellow-300">Druckprüfung vor jedem Auftrag</h2>
            <ul className="mt-4 space-y-3 text-yellow-100/80">
              <li>• Ausrichtung wird vor dem Druck kontrolliert</li>
              <li>• Supports und kritische Stellen werden geprüft</li>
              <li>• Risikoanalyse bei feinen oder problematischen STL-Dateien</li>
              <li>• Rückmeldung vor Fehldrucken und unnötigen Kosten</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t border-yellow-700/30 py-8 text-center text-sm text-yellow-500">
        Dark Grim Prints – Resin Druck für Warhammer 40K
      </footer>
    </main>
  );
}
