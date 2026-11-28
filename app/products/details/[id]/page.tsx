
"use client";

import Navbar from "@/app/components/Navbar";
import { products, type Product } from "@/app/data/products";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/app/components/CartContext";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const productId = Number(params.id);

  const product = products.find((item) => item.id === productId);

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}

function ProductDetails({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const sizeMatch = product.name.match(
    /\b\d+(?:\.\d+)?\s?(?:KG|GM|G|LTR|ML|L)\b/i
  );

  const size = sizeMatch
    ? sizeMatch[0].toUpperCase()
    : "See product label";

  function handleAddToCart() {
    addToCart(
      {
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
      },
      quantity
    );

    setAdded(true);
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-green-50 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link
            href={`/products/${product.category.toLowerCase()}`}
            className="inline-flex rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-100"
          >
            ← Back to {product.category} Products
          </Link>

          <div className="mt-8 grid gap-8 rounded-3xl bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-gradient-to-br from-green-50 to-green-100 sm:min-h-[420px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-6"
                priority
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-sm font-bold uppercase tracking-widest text-green-700">
                Agrohit Crop Science · {product.category}
              </p>

              <h1 className="mt-3 text-3xl font-extrabold leading-tight text-green-950 sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-5">
                {product.price != null ? (
                  <p className="text-2xl font-extrabold text-green-800">
                    Rs. {product.price.toLocaleString("en-PK")}
                  </p>
                ) : (
                  <p className="text-base font-semibold text-gray-600">
                    Price available on request
                  </p>
                )}
              </div>

              <div className="mt-6 rounded-xl border border-green-100 bg-green-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  Pack Size / Weight
                </p>
                <p className="mt-1 text-lg font-bold text-gray-900">
                  {size}
                </p>
              </div>

              <section className="mt-6">
                <h2 className="text-lg font-bold text-green-950">
                  Product Description
                </h2>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {product.description}
                </p>
              </section>

              <section className="mt-6">
                <h2 className="text-lg font-bold text-green-950">
                  Uses & Information
                </h2>
                <ul className="mt-3 space-y-2">
                  {product.uses.map((use, index) => (
                    <li
                      key={index}
                      className="flex gap-2 text-sm leading-6 text-gray-600"
                    >
                      <span className="font-bold text-green-700">✓</span>
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                Always read the product label and follow the recommended
                instructions before use.
              </p>

              <div className="mt-6">
                <p className="mb-3 text-sm font-bold text-gray-800">
                  Quantity
                </p>

                <div className="inline-flex items-center overflow-hidden rounded-xl border border-green-200">
                  <button
                    type="button"
                    onClick={() => {
                      setQuantity((current) => Math.max(1, current - 1));
                      setAdded(false);
                    }}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="h-12 w-12 text-xl font-bold text-green-800 transition hover:bg-green-50 disabled:opacity-40"
                  >
                    −
                  </button>

                  <span className="flex h-12 w-14 items-center justify-center border-x border-green-200 font-bold text-gray-900">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setQuantity((current) => current + 1);
                      setAdded(false);
                    }}
                    aria-label="Increase quantity"
                    className="h-12 w-12 text-xl font-bold text-green-800 transition hover:bg-green-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="mt-6 w-full rounded-xl bg-green-700 px-6 py-4 font-bold text-white transition hover:bg-green-800"
              >
                {added ? "✓ Added to Cart" : "Add to Cart"}
              </button>

              {added && (
                <p
                  role="status"
                  className="mt-3 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-800"
                >
                  {quantity} × {product.name} added to your cart.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
