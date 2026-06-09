import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">Travel Booking</h1>

      <div className="flex gap-4">
        <Link href="/">Accueil</Link>
        <Link href="/destinations">Destinations</Link>
        <Link href="/booking">Réservation</Link>
      </div>
    </nav>
  );
}