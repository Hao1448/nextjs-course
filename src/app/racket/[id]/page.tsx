import { rackets } from "@/app/mock/rackets";

export async function generateStaticParams() {
  return rackets.slice(0, 3).map((racket) => ({
    id: racket.id.toString(),
  }));
}

export default function Racket({ params }: { params: { id: string } }) {
  const product = rackets.find((r) => r.id === Number(params.id));

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-500 mb-2">
            {product.brand.name} • {product.model} • {product.year}
          </p>
          <p className="text-xl font-bold text-blue-600 mb-6">
            {product.price} €
          </p>
          <p className="text-gray-700 mb-6">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
