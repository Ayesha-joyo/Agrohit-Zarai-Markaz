export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Side */}
          <div>
            <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              About Us
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Supporting Better
              <span className="block text-green-700">
                Agriculture
              </span>
            </h2>

            <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Agrohit Zarai Markaz is focused on providing quality
              agricultural products and crop solutions for farmers
              and growers.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Our product range includes quality seeds, crop protection
              solutions and plant nutrition products designed to support
              healthier crops and better farming.
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl border border-green-100 bg-green-50 p-5">
                <div className="text-3xl">🌱</div>
                <h3 className="mt-3 font-bold text-gray-900">
                  Quality Products
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Agricultural products selected for farming needs.
                </p>
              </div>

              <div className="rounded-xl border border-green-100 bg-green-50 p-5">
                <div className="text-3xl">🌾</div>
                <h3 className="mt-3 font-bold text-gray-900">
                  Crop Focused
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Solutions for supporting healthy and productive crops.
                </p>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="rounded-3xl bg-green-800 p-6 shadow-xl sm:p-8">
              <div className="rounded-2xl bg-white p-6 sm:p-8">

                <div className="text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
                    🌿
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold text-green-800">
                    Agrohit Zarai Markaz
                  </h3>

                  <p className="mt-2 text-sm font-medium text-gray-500">
                    Agricultural Products & Crop Solutions
                  </p>
                </div>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-gray-100 pt-6">

                  <div className="text-center">
                    <div className="text-2xl font-extrabold text-green-700">
                      3
                    </div>
                    <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                      Categories
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-extrabold text-green-700">
                      100%
                    </div>
                    <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                      Agriculture
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-extrabold text-green-700">
                      🌱
                    </div>
                    <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                      Growth
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -bottom-5 -right-5 -z-10 h-24 w-24 rounded-full bg-green-100 sm:h-32 sm:w-32" />
          </div>

        </div>
      </div>
    </section>
  );
}