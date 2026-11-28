export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-green-950 pt-20"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-green-950/65" />

      {/* Green Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-900/60 to-green-950/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">

          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-300/40 bg-white/10 px-3 py-2 backdrop-blur-sm sm:px-4">
            <span className="text-base sm:text-lg">🌱</span>

            <span className="text-xs font-medium text-green-100 sm:text-sm">
              Quality Agricultural Products
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Agrohit
            <span className="block text-green-300">
              Zarai Markaz
            </span>
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-2xl text-base leading-7 text-green-50 sm:mt-6 sm:text-lg sm:leading-8 lg:text-xl">
            Your trusted source for quality agricultural products,
            seeds, fertilizers and crop solutions for healthier crops
            and better farming.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#categories"
              className="rounded-full bg-green-500 px-6 py-3 text-center text-sm font-bold text-white shadow-lg transition hover:bg-green-400 sm:px-7 sm:py-3.5 sm:text-base"
            >
              Explore Products →
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/50 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-green-900 sm:px-7 sm:py-3.5 sm:text-base"
            >
              Learn More
            </a>
          </div>

          {/* Highlights */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">

            {/* Quality Seeds */}
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="text-2xl">🌾</div>

              <p className="mt-2 text-sm font-semibold text-white">
                Quality Seeds
              </p>
            </div>

            {/* Crop Solutions */}
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="text-2xl">🌱</div>

              <p className="mt-2 text-sm font-semibold text-white">
                Crop Solutions
              </p>
            </div>

            {/* Better Farming */}
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="text-2xl">🚜</div>

              <p className="mt-2 text-sm font-semibold text-white">
                Better Farming
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Curve */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-white [clip-path:ellipse(65%_60%_at_50%_100%)] sm:h-20" />
    </section>
  );
}