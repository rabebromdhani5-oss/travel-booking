import Image from "next/image";

const team = [
  { name: "Amira Ben Salah", role: "Fondatrice & Directrice artistique", emoji: "👩‍🎨", bio: "Artiste peintre avec 15 ans d'expérience, diplômée des Beaux-Arts de Tunis." },
  { name: "Karim Slama", role: "Formateur Poterie & Sculpture", emoji: "🧑‍🏫", bio: "Céramiste reconnu, ses créations sont exposées dans plusieurs galeries tunisiennes." },
  { name: "Nadia Mansouri", role: "Formatrice Dessin & Illustration", emoji: "👩‍💼", bio: "Illustratrice professionnelle et enseignante passionnée depuis 8 ans." },
  { name: "Sami Bouaziz", role: "Formateur Peinture avancée", emoji: "🎨", bio: "Peintre contemporain, lauréat du Prix National des Arts Plastiques 2019." },
];

const milestones = [
  { year: "2020", event: "Création d'Art District par Amira Ben Salah dans un petit atelier de 50m²" },
  { year: "2021", event: "Premier vernissage : 30 œuvres exposées, 200 visiteurs en une soirée" },
  { year: "2022", event: "Expansion du club : 3 salles d'ateliers, 100 membres actifs" },
  { year: "2023", event: "Lancement de la galerie permanente et des abonnements membres" },
  { year: "2024", event: "500 membres, 12 disciplines artistiques, partenariat avec des galeries internationales" },
  { year: "2025", event: "Lancement du site web officiel et des réservations en ligne" },
];

export default function NotreHistoirePage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=1600&q=80" alt="Art District histoire" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#722F37]/95 to-[#2D2D2D]/95" />
        <div className="relative">
        <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Notre histoire</span>
        <h1 className="font-display text-5xl lg:text-6xl font-semibold text-white mt-3 mb-6">
          Nés de la passion,<br />
          <span className="italic text-[#C9A227]">grandis par l'art</span>
        </h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Art District est né d'une conviction simple : l'art doit être accessible à tous et partagé dans un espace de beauté.
        </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-semibold text-[#2D2D2D] mb-6">Notre mission</h2>
          <p className="text-[#4A4A4A] text-lg leading-relaxed mb-8">
            Nous croyons que la créativité est un besoin fondamental de l'être humain. Art District a été créé pour offrir un sanctuaire où chacun peut explorer son potentiel artistique, sans jugement, dans un cadre inspirant et bienveillant.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {[
              { title: "Inspirer", desc: "Créer un espace qui éveille la créativité dès que vous franchissez la porte.", icon: "✨" },
              { title: "Enseigner", desc: "Transmettre des techniques artistiques avec passion et pédagogie.", icon: "📚" },
              { title: "Rassembler", desc: "Construire une communauté soudée autour de l'amour de l'art.", icon: "🤝" },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-display text-xl font-semibold text-[#2D2D2D] mb-2">{v.title}</h3>
                <p className="text-[#4A4A4A] text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-4xl font-semibold text-[#2D2D2D] text-center mb-14">Notre parcours</h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#F5F0E8]" />
            <div className="space-y-8">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 relative">
                  <div className="w-16 h-16 rounded-full bg-[#722F37] text-white flex items-center justify-center font-display font-bold text-sm shrink-0 z-10">
                    {m.year}
                  </div>
                  <div className="flex-1 pt-3 pb-6">
                    <p className="text-[#4A4A4A]">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-semibold text-[#2D2D2D]">Notre équipe</h2>
            <p className="text-[#8B8178] mt-3">Des artistes passionnés dévoués à votre épanouissement créatif</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div className="w-20 h-20 rounded-full bg-[#722F37]/10 mx-auto mb-4 flex items-center justify-center text-4xl">
                  {t.emoji}
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2D2D2D] mb-1">{t.name}</h3>
                <div className="text-[#722F37] text-sm font-medium mb-3">{t.role}</div>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
