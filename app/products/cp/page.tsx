
import Navbar from "@/app/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/app/data/products";

export default function CPProductsPage() {
  const categoryProducts = products.filter(
    (product) => product.category === "CP"
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* HEADER */}
        <section className="bg-gradient-to-br from-green-950 via-green-800 to-green-900 px-4 pb-16 pt-28 text-white sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Link
              href="/#categories"
              className="inline-flex items-center text-sm font-medium text-green-200 transition hover:text-white"
            >
              ← Back to Categories
            </Link>

            <div className="mt-8 max-w-3xl">
              <div className="text-6xl">🌱</div>

              <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-green-300">
                CP
              </p>

              <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Agrohit Crop Science CP
              </h1>

              <p className="mt-4 text-lg font-semibold text-green-200">
                Crop Protection & Agricultural Solutions
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-green-50 sm:text-base">
                Explore our crop protection and agricultural solutions
                designed for better crop care and farming needs.
              </p>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-3 border-b border-green-100 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
                  Product Range
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl">
                  CP Products
                </h2>
              </div>

              <p className="text-sm font-medium text-gray-500">
                {categoryProducts.length} Products
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categoryProducts.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* PRODUCT IMAGE */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-green-50 to-green-100">
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-green-200/40" />
                    <div className="absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-green-200/30" />

                    <div className="relative z-10 h-full w-full transition duration-300 group-hover:scale-105">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-4"
                      />
                    </div>

                    <span className="absolute right-3 top-3 z-20 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-green-700 shadow-sm">
                      CP
                    </span>
                  </div>

                  {/* PRODUCT INFO */}
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-green-600">
                      Agrohit Crop Science
                    </p>

                    <h3 className="mt-2 min-h-[48px] text-base font-bold leading-6 text-gray-900">
                      {product.name}
                    </h3>

                    {/* PRODUCT PRICE */}
                    <div className="mt-3 min-h-10">
                      {product.price != null ? (
                        <p className="text-xl font-extrabold text-green-800">
                          Rs.{" "}
                          {Number(product.price).toLocaleString("en-PK")}
                        </p>
                      ) : (
                        <p className="text-sm font-medium text-gray-500">
                          Price available on request
                        </p>
                      )}
                    </div>

                    {/* VIEW DESCRIPTION BUTTON */}
                    <div className="mt-4 border-t border-gray-100 pt-4">
                      <Link
                        href={`/products/details/${product.id}`}
                        className="flex w-full items-center justify-center rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-800"
                      >
                        View Description →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BACK */}
        <section className="border-t border-green-100 bg-green-50 px-4 py-10 text-center">
          <Link
            href="/#categories"
            className="inline-flex rounded-full bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
          >
            ← Explore Other Categories
          </Link>
        </section>
      </main>
    </>
  );
}
