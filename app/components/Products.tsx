import ProductCard from "./ProductCard";
import { products } from "../data/products";
export default function Products() {
  return (
    <section
      id="products"
      className="bg-[#050C18] py-28 px-6 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="uppercase tracking-[4px] font-semibold text-sky-400">
            Premium Collection
          </p>
          <h2 className="mt-4 text-5xl font-extrabold">
            Our Premium Products
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-300">
            Carefully selected premium products and services designed to
            improve health, lifestyle, luxury, and global opportunities.
          </p>
        </div>
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              name={product.name}
              category={product.category}
              image={product.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}