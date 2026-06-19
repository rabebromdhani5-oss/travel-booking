import Link from "next/link";
import Image from "next/image";

const creneaux = [
  { id: 1, date: "Lundi 23 Juin", heure: "10:00 – 12:00", places: 4 },
  { id: 2, date: "Mercredi 25 Juin", heure: "14:00 – 16:00", places: 8 },
  { id: 3, date: "Samedi 28 Juin", heure: "09:00 – 11:00", places: 2 },
  { id: 4, date: "Lundi 30 Juin", heure: "10:00 – 12:00", places: 12 },
];

export default function AtelierDetailPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-[#8B8178] mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-[#722F37]">Accueil</Link>
          <span>/</span>
          <Link href="/ateliers" className="hover:text-[#722F37]">Ateliers</Link>
          <span>/</span>
          <span className="text-[#2D2D2D]">Peinture Aquarelle</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="relative rounded-2xl h-72 overflow-hidden mb-8">
              <Image src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1200&q=80" alt="Peinture Aquarelle" fill className="object-cover" />
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              <span className="text-sm font-medium text-[#722F37] bg-[#722F37]/10 px-4 py-1.5 rounded-full">Peinture</span>
              <span className="text-sm text-[#8B8178] bg-[#F5F0E8] px-4 py-1.5 rounded-full">Débutant</span>
              <span className="text-sm text-[#8B8178] bg-[#F5F0E8] px-4 py-1.5 rounded-full">⏱ 2 heures</span>
            </div>

            <h1 className="font-display text-4xl font-semibold text-[#2D2D2D] mb-4">Peinture Aquarelle</h1>
            <p className="text-[#4A4A4A] text-lg leading-relaxed mb-6">
              Découvrez la magie de l&apos;aquarelle dans nos ateliers conviviaux. Apprenez à maîtriser la transparence, les lavis et les mélanges de couleurs pour créer des œuvres lumineuses et expressives.
            </p>

            <h2 className="font-display text-2xl font-semibold text-[#2D2D2D] mb-4">Programme</h2>
            <ul className="space-y-3 mb-8">
              {["Introduction aux matériaux et pinceaux", "Techniques de base : lavis plat et dégradé", "Mélange des couleurs et harmonie", "Création d'une composition libre", "Critique constructive et conseils personnalisés"].map((p) => (
                <li key={p} className="flex items-start gap-3 text-[#4A4A4A]">
                  <svg className="w-5 h-5 text-[#C9A227] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>

            <h2 className="font-display text-2xl font-semibold text-[#2D2D2D] mb-4">Formateur</h2>
            <div className="flex items-center gap-4 p-4 bg-[#FBF8F4] rounded-xl mb-8">
              <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                <Image src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80" alt="Amira Ben Salah" fill className="object-cover" />
              </div>
              <div>
                <div className="font-semibold text-[#2D2D2D]">Amira Ben Salah</div>
                <div className="text-sm text-[#8B8178]">Artiste-peintre, 10 ans d&apos;expérience</div>
              </div>
            </div>
          </div>

          {/* Booking sidebar */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-28">
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display text-4xl font-bold text-[#722F37]">45 DT</span>
                <span className="text-[#8B8178]">/session</span>
              </div>

              <h3 className="font-semibold text-[#2D2D2D] mb-4">Choisir un créneau</h3>
              <div className="space-y-3 mb-6">
                {creneaux.map((c) => (
                  <label key={c.id} className="flex items-center gap-3 p-3 rounded-lg border border-[#F5F0E8] hover:border-[#722F37] cursor-pointer transition-colors">
                    <input type="radio" name="creneau" className="accent-[#722F37]" />
                    <div className="flex-1">
                      <div className="font-medium text-[#2D2D2D] text-sm">{c.date}</div>
                      <div className="text-xs text-[#8B8178]">{c.heure} · {c.places} places</div>
                    </div>
                  </label>
                ))}
              </div>

              <Link href="/membre" className="w-full block text-center btn-primary py-4 rounded-lg font-semibold mb-3">
                Réserver ma place
              </Link>
              <p className="text-center text-xs text-[#8B8178]">
                Annulation gratuite jusqu&apos;à 24h avant
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
