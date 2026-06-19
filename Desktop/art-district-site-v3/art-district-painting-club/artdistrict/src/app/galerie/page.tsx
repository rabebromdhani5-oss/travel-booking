import Image from "next/image";
import Reveal from "@/components/Reveal";

const oeuvres = [
  { id: 1, titre: "Coucher de Soleil à Sidi Bou Said", artiste: "Lina Ben Ahmed", technique: "Aquarelle", dimensions: "40x60cm", disponible: true, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80" },
  { id: 2, titre: "Portrait en Fusain", artiste: "Karim Mansouri", technique: "Fusain", dimensions: "30x40cm", disponible: true, image: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=600&q=80" },
  { id: 3, titre: "Vase Bleu", artiste: "Sana Trabelsi", technique: "Céramique", dimensions: "H: 25cm", disponible: false, image: "https://images.unsplash.com/photo-1565122256926-473ab3dffcf4?w=600&q=80" },
  { id: 4, titre: "Médina en Abstraction", artiste: "Ahmed Borsali", technique: "Acrylique", dimensions: "60x80cm", disponible: true, image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&q=80" },
  { id: 5, titre: "Calligraphie الحياة", artiste: "Leila Trabelsi", technique: "Calligraphie", dimensions: "50x50cm", disponible: true, image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80" },
  { id: 6, titre: "Nature Morte aux Figues", artiste: "Amira Ben Salah", technique: "Huile", dimensions: "40x50cm", disponible: false, image: "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=600&q=80" },
  { id: 7, titre: "Jasmin de Nuit", artiste: "Nadia Mansouri", technique: "Aquarelle", dimensions: "30x40cm", disponible: true, image: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=600&q=80" },
  { id: 8, titre: "Paysage Montagneux", artiste: "Sami Bouaziz", technique: "Acrylique", dimensions: "70x100cm", disponible: true, image: "https://images.unsplash.com/photo-1547333590-47fae5f58d21?w=600&q=80" },
];

export default function GaleriePage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative bg-[#2D2D2D] py-20 px-6 overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=1600&q=80" alt="Galerie" fill className="object-cover opacity-40" />
        <div className="relative max-w-7xl mx-auto text-center">
          <Reveal>
            <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Galerie d&apos;art</span>
            <h1 className="font-display text-5xl font-semibold text-white mt-3 mb-4">Œuvres de nos membres</h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Découvrez les créations uniques de notre communauté. Chaque pièce raconte une histoire.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Grid masonry-style */}
      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-10">
            {["Tous", "Peinture", "Dessin", "Sculpture", "Calligraphie"].map((f) => (
              <button key={f} className="px-5 py-2 rounded-full text-sm font-medium border border-[#722F37] text-[#722F37] hover:bg-[#722F37] hover:text-white transition-colors">
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {oeuvres.map((o, i) => (
              <Reveal key={o.id} delay={(i % 4) * 0.08}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group cursor-pointer h-full">
                  <div className="relative h-56 overflow-hidden">
                    <Image src={o.image} alt={o.titre} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    {!o.disponible && (
                      <div className="absolute top-3 right-3 bg-[#2D2D2D]/80 text-white text-xs px-3 py-1 rounded-full">Vendu</div>
                    )}
                    {o.disponible && (
                      <div className="absolute inset-0 bg-[#722F37]/0 group-hover:bg-[#722F37]/20 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#722F37] font-medium text-sm bg-white px-4 py-2 rounded-full">
                          Voir + Contacter
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-semibold text-[#2D2D2D] mb-1 group-hover:text-[#722F37] transition-colors">
                      {o.titre}
                    </h3>
                    <p className="text-sm text-[#8B8178]">{o.artiste}</p>
                    <div className="flex items-center justify-between mt-3 text-xs text-[#8B8178]">
                      <span>{o.technique} · {o.dimensions}</span>
                      <span className={o.disponible ? "text-[#4A7C59] font-medium" : "text-[#B94545]"}>
                        {o.disponible ? "Disponible" : "Vendu"}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA soumettre */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#2D2D2D] mb-4">Exposez vos œuvres</h2>
          <p className="text-[#4A4A4A] mb-8">Membre Art District ? Soumettez vos créations pour rejoindre notre galerie.</p>
          <a href="/contact" className="btn-primary px-8 py-4 rounded-lg font-semibold inline-block">
            Soumettre une œuvre
          </a>
        </div>
      </section>
    </div>
  );
}
