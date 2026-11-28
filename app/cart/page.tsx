"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { useCart } from "@/app/components/CartContext";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const total = cartItems.reduce((sum, item) => {
    if (item.price === null) return sum;
    return sum + item.price * item.quantity;
  }, 0);

  const hasUnpricedProducts = cartItems.some(
    (item) => item.price === null
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-green-50 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-extrabold text-green-950 sm:text-4xl">
            Your Shopping Cart
          </h1>

          <p className="mt-2 text-gray-600">
            Review your selected Agrohit products.
          </p>

          {cartItems.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm">
              <p className="text-lg font-semibold text-gray-700">
                Your cart is empty.
              </p>

              <Link
                href="/"
                className="mt-5 inline-block rounded-xl bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="grid gap-4 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr]"
                  >
                    <div className="relative h-32 overflow-hidden rounded-xl bg-green-50">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="120px"
                        className="object-contain p-2"
                      />
                    </div>

                    <div className="flex flex-col justify-center">
                      <h2 className="font-bold text-green-950">
                        {item.name}
                      </h2>

                      <p className="mt-2 font-semibold text-green-800">
                        {item.price !== null
                          ? `Rs. ${item.price.toLocaleString("en-PK")}`
                          : "Price available on request"}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center rounded-lg border border-green-200">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="h-9 w-9 font-bold text-green-800 disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span className="min-w-10 text-center font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="h-9 w-9 font-bold text-green-800"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-sm font-semibold text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>

                      {item.price !== null && (
                        <p className="mt-3 text-sm text-gray-600">
                          Subtotal: Rs.{" "}
                          {(item.price * item.quantity).toLocaleString("en-PK")}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-green-950">
                  Order Summary
                </h2>

                <div className="mt-5 flex justify-between gap-3 border-b border-gray-200 pb-4">
                  <span className="text-gray-600">Priced products total</span>
                  <span className="font-bold text-green-800">
                    Rs. {total.toLocaleString("en-PK")}
                  </span>
                </div>

                {hasUnpricedProducts && (
                  <p className="mt-4 text-sm leading-6 text-amber-800">
                    Some products have no listed price. Their prices will need
                    to be confirmed before the final order total is known.
                  </p>
                )}

                <p className="mt-4 text-xs text-gray-500">
                  This is a cart summary, not a confirmed order.
                </p>

                <Link
                  href="/"
                  className="mt-6 block rounded-xl bg-green-700 px-5 py-3 text-center font-bold text-white hover:bg-green-800"
                >
                  Continue Shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </main>
    </>
  );
}