import Image from "next/image";

export default function Home() {
  return (
    <main className="p-10">

      <section className="text-center">

        <h1 className="text-5xl font-bold">
          Explore The World
        </h1>

        <p className="text-gray-600 text-xl mt-4">
          Discover amazing destinations and unforgettable experiences.
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6">
          Explore Now
        </button>
        <div className="mt-10 flex justify-center">
  <Image
    src="/neom-STV2s3FYw7Y-unsplash.jpg"
    alt="Travel"
    width={1000}
    height={600}
    className="rounded-xl shadow-lg"
  />
</div>

      </section>
      <section className="mt-16">

  <h2 className="text-3xl font-bold text-center">
    Popular Destinations
  </h2>

  <div className="grid md:grid-cols-3 gap-6 mt-8">

<div className="p-6 rounded-xl shadow-lg bg-white hover:scale-105 transition">      <h3 className="text-xl font-bold">Paris</h3>
      <p className="mt-2 text-gray-600">
        City of lights and romance.
      </p>
    </div>

<div className="p-6 rounded-xl shadow-lg bg-white hover:scale-105 transition">      <h3 className="text-xl font-bold">Dubai</h3>
      <p className="mt-2 text-gray-600">
        Luxury and modern architecture.
      </p>
    </div>

    <div className="p-6 rounded-xl shadow-lg bg-white hover:scale-105 transition">
      <h3 className="text-xl font-bold">Istanbul</h3>
      <p className="mt-2 text-gray-600">
        A bridge between Europe and Asia.
      </p>
    </div>

  </div>

</section>

    </main>
  );
}