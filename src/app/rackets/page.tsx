import Link from "next/link";
import { rackets } from "@/app/mock/rackets";

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Каталог ракеток</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {rackets.map((racket) => (
          <div
            key={racket.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={racket.imageUrl}
              alt={racket.name}
              className="w-full h-60 object-cover"
            />
            <div className="p-4 flex flex-col">
              <h2 className="text-lg font-semibold">{racket.name}</h2>
              <p className="text-gray-500 text-sm mb-2">
                {racket.brand.name} • {racket.year}
              </p>
              <p className="text-xl font-bold mb-4">{racket.price} €</p>
              <Link
                href={`/racket/${racket.id}`}
                className="mt-auto bg-blue-600 text-white text-center py-2 rounded-xl hover:bg-blue-700 transition"
              >
                Подробнее
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
