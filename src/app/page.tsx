import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-blue-900">
          Welcome to MediCare
        </h2>
        <p className="text-lg text-gray-600">
          Providing trusted healthcare with expert doctors and modern facilities.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/hospital.jpg"
          alt="Hospital"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-blue-700"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-900">Expert Doctors</h3>
          <p className="mt-2 text-gray-700">Qualified specialists for your care.</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-900">24/7 Emergency</h3>
          <p className="mt-2 text-gray-700">Always ready in times of need.</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-900">Modern Labs</h3>
          <p className="mt-2 text-gray-700">Advanced equipment & diagnostics.</p>
        </div>
      </div>
    </section>
  );
}
