
import Image from "next/image";

export default function Categories() {
  return (
    <section
      id="categories"
      className="bg-green-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-green-600 sm:text-sm sm:tracking-[0.25em]">
            Explore
          </p>

          <h2 className="text-3xl font-extrabold text-green-950 sm:text-4xl lg:text-5xl">
            Our Categories
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
            Explore our agricultural product categories for crop
            protection, plant nutrition and quality seeds.
          </p>
        </div>

        {/* Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12 lg:gap-8">
          {/* CP CARD */}
          <div className="group overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="relative h-52 overflow-hidden bg-green-900 sm:h-56">
              <Image
                src="/categories/cp.png"
                alt="Agrohit Crop Science CP"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/10" />

              <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/95 px-5 py-2 shadow-lg">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-green-800">
                  CP
                </p>
              </div>
            </div>

            <div className="p-6 text-center sm:p-7">
              <h3 className="text-xl font-extrabold text-green-950 sm:text-2xl">
                Agrohit Crop Science CP
              </h3>

              <p className="mt-3 text-sm font-semibold text-green-700">
                Crop Protection & Agricultural Solutions
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Agricultural solutions to support crop protection
                and healthier farming.
              </p>

              <a
                href="/products/cp"
                className="mt-6 inline-flex items-center rounded-full bg-green-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
              >
                View Products
                <span className="ml-2 transition group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* MN CARD */}
          <div className="group overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="relative h-52 overflow-hidden bg-green-900 sm:h-56">
              <Image
                src="/categories/mn.png"
                alt="Agrohit Crop Science MN"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/10" />

              <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/95 px-5 py-2 shadow-lg">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-green-800">
                  MN
                </p>
              </div>
            </div>

            <div className="p-6 text-center sm:p-7">
              <h3 className="text-xl font-extrabold text-green-950 sm:text-2xl">
                Agrohit Crop Science MN
              </h3>

              <p className="mt-3 text-sm font-semibold text-green-700">
                Plant Nutrition & Crop Care
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Plant nutrition and crop-care products for healthy
                and productive crops.
              </p>

              <a
                href="/products/mn"
                className="mt-6 inline-flex items-center rounded-full bg-green-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
              >
                View Products
                <span className="ml-2 transition group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* SEED CARD */}
          <div className="group overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="relative h-52 overflow-hidden bg-green-900 sm:h-56">
              <Image
                src="/categories/seed.png"
                alt="Agrohit Crop Science SEED"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/10" />

              <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/95 px-5 py-2 shadow-lg">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-green-800">
                  SEED
                </p>
              </div>
            </div>

            <div className="p-6 text-center sm:p-7">
              <h3 className="text-xl font-extrabold text-green-950 sm:text-2xl">
                Agrohit Crop Science SEED
              </h3>

              <p className="mt-3 text-sm font-semibold text-green-700">
                Quality Seeds for Better Crops
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Quality agricultural seeds selected to support
                successful cultivation and better crops.
              </p>

              <a
                href="/products/seed"
                className="mt-6 inline-flex items-center rounded-full bg-green-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
              >
                View Products
                <span className="ml-2 transition group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
