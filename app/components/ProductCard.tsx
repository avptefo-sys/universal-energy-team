type ProductCardProps = {
  name: string;
  category: string;
  image: string;
};
export default function ProductCard({
  name,
  category,
  image,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-sky-800/40 bg-gradient-to-b from-[#071426] to-[#0B1E36] transition-all duration-500 hover:-translate-y-3 hover:border-sky-400 hover:shadow-[0_0_45px_rgba(59,130,246,.35)]">
      <div className="flex h-[340px] items-center justify-center p-8">
        <img
          src={image}
          alt={name}
          className="max-h-[260px] max-w-[260px] object-contain transition-all duration-700 group-hover:scale-110"
        />
      </div>
      <div className="border-t border-sky-800/40 px-6 py-8 text-center">
        <h3 className="text-2xl font-bold text-white">
          {name}
        </h3>
        <p className="mt-3 text-base text-sky-300">
          {category}
        </p>
      </div>
    </div>
  );
}