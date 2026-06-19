import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const ateliers = [
  { id: 1, titre: "Peinture Aquarelle", categorie: "Peinture", niveau: "Débutant", duree: "2h", prix: 45, formateur: "Amira Ben Salah", description: "Maîtrisez la fluidité de l'aquarelle dans un cadre inspirant. Apprenez les mélanges de couleurs, les lavis et les effets de transparence.", places: 12, image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80" },
  { id: 2, titre: "Poterie & Céramique", categorie: "Sculpture", niveau: "Tous niveaux", duree: "2h30", prix: 55, formateur: "Karim Slama", description: "Façonnez l'argile entre vos mains. Du tour de potier aux techniques de modelage, créez des pièces uniques.", places: 8, image: "https://images.unsplash.com/photo-1565122256926-473ab3dffcf4?w=800&q=80" },
  { id: 3, titre: "Dessin au Fusain", categorie: "Dessin", niveau: "Intermédiaire", duree: "1h30", prix: 35, formateur: "Nadia Mansouri", description: "Explorez les nuances et la profondeur avec le fusain. Portraits, paysages et natures mortes.", places: 15, image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80" },
  { id: 4, titre: "Peinture Acrylique", categorie: "Peinture", niveau: "Avancé", duree: "3h", prix: 65, formateur: "Sami Bouaziz", description: "Techniques avancées d'acrylique : texturation, effets, couches, peinture abstraite et figurative.", places: 10, image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80" },
  { id: 5, titre: "Calligraphie Arabe", categorie: "Calligraphie", niveau: "Débutant", duree: "2h", prix: 40, formateur: "Leila Trabelsi", description: "Découvrez l'art de la calligraphie arabe traditionnelle avec roseau et encre de Chine.", places: 12, image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80" },
  { id: 6, titre: "Peinture à l'Huile", categorie: "Peinture", niveau: "Intermédiaire", duree: "3h", prix: 70, formateur: "Amira Ben Salah", description: "L'huile dans toute sa splendeur : glacis, empâtement, portrait et paysage.", places: 8, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80" },
];

const categories = ["Tous", "Peinture", "Sculpture", "Dessin", "Calligraphie"];

export default function AteliersPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&q=80" alt="Ateliers Art District" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D2D2D]/95 to-[#722F37]/85" />
        <div className="relative max-w-7xl mx-auto text-center">
          <Reveal>
            <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Nos disciplines</span>
            <h1 className="font-display text-5xl font-semibold text-white mt-3 mb-4">Ateliers Créatifs</h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Des ateliers pour tous les niveaux, animés par des artistes professionnels passionnés.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filtres */}
      <section className="bg-white border-b border-[#F5F0E8] sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-3 overflow-x-auto">
          {categories.map((c) => (
            <button key={c} className="px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap border border-[#722F37] text-[#722F37] hover:bg-[#722F37] hover:text-white transition-colors first:bg-[#722F37] first:text-white">
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ateliers.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) * 0.08}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={a.image} alt={a.titre} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-[#722F37] bg-[#722F37]/10 px-3 py-1 rounded-full">{a.categorie}</span>
                      <span className="text-xs text-[#8B8178] bg-[#F5F0E8] px-3 py-1 rounded-full">{a.niveau}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#2D2D2D] mb-2 group-hover:text-[#722F37] transition-colors">
                      {a.titre}
                    </h3>
                    <p className="text-[#4A4A4A] text-sm leading-relaxed mb-4 flex-1">{a.description}</p>
                    <div className="text-sm text-[#8B8178] mb-4">
                      Formateur : <span className="font-medium text-[#4A4A4A]">{a.formateur}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#F5F0E8]">
                      <div className="flex gap-4 text-sm text-[#8B8178]">
                        <span>⏱ {a.duree}</span>
                        <span>👥 {a.places} places</span>
                      </div>
                      <span className="font-display text-2xl font-bold text-[#722F37]">{a.prix} DT</span>
                    </div>
                    <Link href={`/ateliers/${a.id}`}
                      className="mt-4 w-full block text-center btn-primary py-3 rounded-lg font-semibold text-sm">
                      Voir & Réserver
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
