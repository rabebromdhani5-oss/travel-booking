export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="bg-[#2D2D2D] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Nous contacter</span>
          <h1 className="font-display text-5xl font-semibold text-white mt-3">Venez nous rendre visite</h1>
        </div>
      </section>

      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="font-display text-3xl font-semibold text-[#2D2D2D] mb-6">Envoyez-nous un message</h2>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Prénom</label>
                    <input type="text" placeholder="Votre prénom"
                      className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Nom</label>
                    <input type="text" placeholder="Votre nom"
                      className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Email</label>
                  <input type="email" placeholder="votre@email.com"
                    className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Sujet</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] text-sm text-[#4A4A4A]">
                    <option>Renseignement atelier</option>
                    <option>Abonnement</option>
                    <option>Galerie & œuvres</option>
                    <option>Événements</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Message</label>
                  <textarea rows={5} placeholder="Votre message..."
                    className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent text-sm resize-none" />
                </div>
                <button className="w-full btn-primary py-4 rounded-lg font-semibold">
                  Envoyer le message
                </button>
              </div>
            </div>

            {/* Info */}
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#2D2D2D] mb-8">Informations pratiques</h2>
              <div className="space-y-6">
                {[
                  { icon: "📍", title: "Adresse", content: "Art District, Avenue Habib Bourguiba, Tunis 1000, Tunisie" },
                  { icon: "📞", title: "Téléphone", content: "+216 12 345 678" },
                  { icon: "✉️", title: "Email", content: "contact@artdistrict.tn" },
                  { icon: "🕐", title: "Horaires", content: "Lun – Ven : 9h – 20h\nSam – Dim : 10h – 18h" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#722F37]/10 flex items-center justify-center text-xl shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#2D2D2D] mb-1">{item.title}</h3>
                      <p className="text-[#4A4A4A] text-sm whitespace-pre-line">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp */}
              <div className="mt-8 p-5 bg-[#25D366]/10 rounded-xl border border-[#25D366]/20">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">💬</span>
                  <div>
                    <div className="font-semibold text-[#2D2D2D] mb-1">Contactez-nous sur WhatsApp</div>
                    <a href="https://wa.me/21612345678" className="text-[#25D366] font-medium text-sm hover:underline">
                      Cliquez ici pour démarrer une conversation →
                    </a>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-8 bg-[#F5F0E8] rounded-xl h-48 flex items-center justify-center">
                <div className="text-center text-[#8B8178]">
                  <div className="text-4xl mb-2">🗺️</div>
                  <p className="text-sm">Carte Google Maps</p>
                  <p className="text-xs">(Intégration via Google Maps API)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
