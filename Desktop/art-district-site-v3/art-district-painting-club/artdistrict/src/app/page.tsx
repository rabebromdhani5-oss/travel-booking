import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const stats = [
  { value: "500+", label: "Membres actifs" },
  { value: "12", label: "Ateliers disponibles" },
  { value: "200+", label: "Œuvres en galerie" },
  { value: "5 ans", label: "D'expérience" },
];

const workshops = [
  {
    id: 1, title: "Peinture Aquarelle", category: "Peinture",
    level: "Débutant", duration: "2h", price: "45 DT",
    description: "Maîtrisez la fluidité de l'aquarelle dans un cadre inspirant.",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
  },
  {
    id: 2, title: "Poterie & Céramique", category: "Sculpture",
    level: "Tous niveaux", duration: "2h30", price: "55 DT",
    description: "Façonnez l'argile entre vos mains et créez des pièces uniques.",
    image: "https://images.unsplash.com/photo-1565122256926-473ab3dffcf4?w=800&q=80",
  },
  {
    id: 3, title: "Dessin au Fusain", category: "Dessin",
    level: "Intermédiaire", duration: "1h30", price: "35 DT",
    description: "Explorez les nuances et la profondeur avec le fusain.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
  },
  {
    id: 4, title: "Peinture Acrylique", category: "Peinture",
    level: "Avancé", duration: "3h", price: "65 DT",
    description: "Développez votre style avec des techniques acryliques avancées.",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80",
  },
];

const testimonials = [
  {
    name: "Lina Ben Ahmed", role: "Membre Premium",
    text: "Art District a transformé mon rapport à la créativité. Les ateliers sont inspirants et l'équipe est exceptionnelle.",
    rating: 5,
  },
  {
    name: "Karim Mansouri", role: "Membre Découverte",
    text: "Une ambiance unique en Tunisie. J'ai découvert la poterie ici et je ne peux plus m'en passer !",
    rating: 5,
  },
  {
    name: "Sana Trabelsi", role: "Membre Premium",
    text: "La galerie est magnifique et les formateurs sont de vrais professionnels. Je recommande à tous.",
    rating: 5,
  },
];

const plans = [
  {
    name: "Découverte", price: "29 DT", period: "/mois",
    features: ["2 sessions par mois", "Accès galerie", "Newsletter artistique"],
    cta: "Commencer", highlighted: false,
  },
  {
    name: "Passionné", price: "59 DT", period: "/mois",
    features: ["8 sessions par mois", "Accès galerie illimité", "Réduction 10% boutique", "Accès événements"],
    cta: "Choisir ce plan", highlighted: true,
  },
  {
    name: "Artiste", price: "99 DT", period: "/mois",
    features: ["Sessions illimitées", "Atelier privé 1x/mois", "Réduction 20% boutique", "Accès VIP événements", "Espace de stockage"],
    cta: "Devenir Artiste", highlighted: false,
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
  "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=600&q=80",
  "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=600&q=80",
  "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=600&q=80",
  "https://images.unsplash.com/photo-1547333590-47fae5f58d21?w=600&q=80",
  "https://images.unsplash.com/photo-1452802447250-470a88ac82bc?w=600&q=80",
  "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600&q=80",
  "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=600&q=80",
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1577720580479-7d839d829c73?w=1920&q=80"
          alt="Atelier de peinture Art District"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#2D2D2D]/95 via-[#722F37]/80 to-[#5A252C]/90" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
                <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse" />
                <span className="text-white/80 text-sm font-medium">Premier club d&apos;art hybride en Tunisie</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-5xl lg:text-7xl font-semibold text-white leading-tight mb-6">
                Éveille l&apos;artiste<br />
                <span className="text-[#C9A227] italic">en toi</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-white/70 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl">
                Ateliers créatifs, galerie d&apos;exposition et espace culturel unique. Rejoignez une communauté passionnée d&apos;art à Tunis.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex flex-wrap gap-4">
                <Link href="/ateliers" className="btn-gold px-8 py-4 rounded-lg font-semibold text-lg shadow-lg">
                  Découvrir les ateliers
                </Link>
                <Link href="/formules" className="px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 text-white hover:bg-white/10 transition-colors">
                  Nos formules
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-bold text-[#C9A227]">{s.value}</div>
                <div className="text-white/60 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONCEPT */}
      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Notre concept</span>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#2D2D2D] mt-3 mb-6">
                Un espace où l&apos;art prend vie
              </h2>
              <p className="text-[#4A4A4A] text-lg leading-relaxed mb-6">
                Art District est bien plus qu&apos;un club. C&apos;est un sanctuaire créatif où chaque visiteur peut explorer, apprendre et s&apos;exprimer librement à travers différentes disciplines artistiques.
              </p>
              <p className="text-[#4A4A4A] leading-relaxed mb-8">
                Nos ateliers sont animés par des artistes professionnels passionnés, dans un cadre magnifique conçu pour inspirer. Que vous soyez débutant ou artiste confirmé, vous y trouverez votre place.
              </p>
              <Link href="/notre-histoire" className="inline-flex items-center gap-2 text-[#722F37] font-semibold hover:gap-4 transition-all">
                Notre histoire
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=500&q=80", title: "Peinture", desc: "Aquarelle, acrylique, huile" },
                  { img: "https://images.unsplash.com/photo-1565122256926-473ab3dffcf4?w=500&q=80", title: "Poterie", desc: "Céramique et sculpture" },
                  { img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&q=80", title: "Dessin", desc: "Fusain, crayon, encre" },
                  { img: "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=500&q=80", title: "Galerie", desc: "Exposition et vente" },
                ].map((item) => (
                  <div key={item.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                    <div className="relative h-32 overflow-hidden">
                      <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-semibold text-[#2D2D2D] mb-1">{item.title}</h3>
                      <p className="text-[#8B8178] text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WORKSHOPS */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Nos ateliers</span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#2D2D2D] mt-3">
              Choisissez votre passion
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workshops.map((w, i) => (
              <Reveal key={w.id} delay={i * 0.08}>
                <Link href={`/ateliers/${w.id}`}
                  className="block rounded-2xl overflow-hidden border border-[#F5F0E8] hover:shadow-xl transition-all group h-full">
                  <div className="relative h-44 overflow-hidden">
                    <Image src={w.image} alt={w.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-medium text-white bg-[#722F37]/90 backdrop-blur-sm px-3 py-1 rounded-full">{w.category}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#8B8178]">{w.level}</span>
                      <span className="text-xs text-[#8B8178]">⏱ {w.duration}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#2D2D2D] mb-2 group-hover:text-[#722F37] transition-colors">
                      {w.title}
                    </h3>
                    <p className="text-[#4A4A4A] text-sm leading-relaxed mb-4">{w.description}</p>
                    <span className="font-semibold text-[#722F37]">{w.price}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-10">
            <Link href="/ateliers" className="btn-primary px-8 py-4 rounded-lg font-semibold inline-block">
              Voir tous les ateliers
            </Link>
          </Reveal>
        </div>
      </section>

      {/* GALERIE APERÇU */}
      <section className="section-padding bg-[#2D2D2D]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="flex justify-between items-end mb-10">
            <div>
              <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Galerie</span>
              <h2 className="font-display text-4xl font-semibold text-white mt-2">Les œuvres de nos membres</h2>
            </div>
            <Link href="/galerie" className="hidden md:flex items-center gap-2 text-[#C9A227] font-medium hover:gap-4 transition-all">
              Voir tout <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((src, i) => (
              <Reveal key={i} delay={i * 0.05} className={i === 0 || i === 3 ? "row-span-2" : ""}>
                <div className="relative rounded-xl overflow-hidden aspect-square group cursor-pointer h-full">
                  <Image src={src} alt={`Œuvre ${i + 1}`} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-[#722F37]/0 group-hover:bg-[#722F37]/20 transition-colors" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link href="/galerie" className="text-[#C9A227] font-medium">Voir toute la galerie →</Link>
          </div>
        </div>
      </section>

      {/* FORMULES */}
      <section id="membership" className="section-padding bg-[#FBF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Abonnements</span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#2D2D2D] mt-3">Choisissez votre formule</h2>
            <p className="text-[#8B8178] mt-4 max-w-xl mx-auto">Sans engagement — annulez à tout moment</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div className={`rounded-2xl p-8 h-full ${
                  p.highlighted
                    ? "bg-[#722F37] text-white shadow-xl md:scale-105"
                    : "bg-white text-[#2D2D2D] shadow-sm"
                }`}>
                  {p.highlighted && (
                    <div className="text-center mb-4">
                      <span className="bg-[#C9A227] text-white text-xs font-semibold px-4 py-1.5 rounded-full">Le plus populaire</span>
                    </div>
                  )}
                  <h3 className={`font-display text-2xl font-semibold mb-2 ${p.highlighted ? "text-white" : "text-[#2D2D2D]"}`}>{p.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className={`font-display text-4xl font-bold ${p.highlighted ? "text-white" : "text-[#722F37]"}`}>{p.price}</span>
                    <span className={p.highlighted ? "text-white/70" : "text-[#8B8178]"}>{p.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <svg className={`w-4 h-4 shrink-0 ${p.highlighted ? "text-[#C9A227]" : "text-[#722F37]"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className={p.highlighted ? "text-white/80" : "text-[#4A4A4A]"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/formules" className={`block text-center py-3 rounded-lg font-semibold transition-colors ${
                    p.highlighted
                      ? "bg-[#C9A227] text-white hover:bg-[#b8911f]"
                      : "border-2 border-[#722F37] text-[#722F37] hover:bg-[#722F37] hover:text-white"
                  }`}>
                    {p.cta}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Témoignages</span>
            <h2 className="font-display text-4xl font-semibold text-[#2D2D2D] mt-3">Ce que disent nos membres</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div className="bg-[#FBF8F4] rounded-2xl p-8 h-full">
                  <div className="flex gap-1 mb-4">
                    {Array(t.rating).fill(0).map((_, j) => (
                      <svg key={j} className="w-5 h-5 text-[#C9A227]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[#4A4A4A] leading-relaxed mb-6 italic">&quot;{t.text}&quot;</p>
                  <div>
                    <div className="font-semibold text-[#2D2D2D]">{t.name}</div>
                    <div className="text-sm text-[#8B8178]">{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative section-padding overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1452802447250-470a88ac82bc?w=1600&q=80"
          alt="Atelier créatif"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#722F37]/95 to-[#5A252C]/95" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-6">
              Prêt à créer quelque chose de beau ?
            </h2>
            <p className="text-white/70 text-lg mb-10">
              Rejoignez notre communauté de créateurs passionnés. Premier mois offert pour les nouveaux membres.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/formules" className="btn-gold px-10 py-4 rounded-lg font-semibold text-lg shadow-lg">
                Commencer maintenant
              </Link>
              <Link href="/contact" className="px-10 py-4 rounded-lg font-semibold text-lg border-2 border-white/40 text-white hover:bg-white/10 transition-colors">
                Nous contacter
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
