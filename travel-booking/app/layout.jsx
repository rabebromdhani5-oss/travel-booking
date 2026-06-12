import "./globals.css";

export const metadata = {
  title: "Travezia - Travel Booking",
  description: "Book your dream vacation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-slate-50 antialiased">
        {/* L'ancienne barre bleue a été supprimée d'ici ! */}
        {children}
      </body>
    </html>
  );
}