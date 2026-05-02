'use client';

export default function ProductGrid({ products }: { products: any[] }) {
  return (
    <div className="w-full max-w-5xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
      {products.map((product) => (
        <div key={product.id} className="group bg-zinc-900/40 border border-zinc-800 rounded-3xl overflow-hidden hover:border-zinc-500 transition-all duration-500">
          <div className="aspect-square relative overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl font-bold text-white">{product.name}</h3>
              <p className="text-zinc-400 text-sm mt-2">{product.description}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-white">₺{product.price}</span>
                <button className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-zinc-200 transition-all">+ Sepete Ekle</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}