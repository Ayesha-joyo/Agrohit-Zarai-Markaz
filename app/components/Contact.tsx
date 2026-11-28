export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-green-950 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-300">
            Get In Touch
          </p>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Contact Agrohit Zarai Markaz
          </h2>

          <p className="mt-4 text-sm leading-7 text-green-100 sm:text-base">
            Have a question about our agricultural products or need
            information about a category? Get in touch with us.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">

          {/* Address */}
          <div className="rounded-2xl border border-green-800 bg-green-900/60 p-6 text-center transition duration-300 hover:-translate-y-1 hover:bg-green-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-700 text-2xl">
              📍
            </div>

            <h3 className="mt-5 text-lg font-bold">
              Visit Us
            </h3>

            <p className="mt-3 text-sm leading-6 text-green-100">
              Agrohit Zarai Markaz Main Gharo Bus Stop Near Meezan Bank
              <br />
              Your trusted agricultural products store
            </p>
          </div>

          {/* Phone */}
          <div className="rounded-2xl border border-green-800 bg-green-900/60 p-6 text-center transition duration-300 hover:-translate-y-1 hover:bg-green-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-700 text-2xl">
              📞
            </div>

            <h3 className="mt-5 text-lg font-bold">
              Call Us
            </h3>

            <p className="mt-3 text-sm leading-6 text-green-100">
              For product information and
              <br />
              agricultural inquiries
            </p>

            <a
              href="tel:03332645910"
              className="mt-4 inline-block font-semibold text-green-300 transition hover:text-white"
            >
              +92 333 2645910
            </a>
          </div>

          {/* Email */}
          <div className="rounded-2xl border border-green-800 bg-green-900/60 p-6 text-center transition duration-300 hover:-translate-y-1 hover:bg-green-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-700 text-2xl">
              ✉️
            </div>

            <h3 className="mt-5 text-lg font-bold">
              Email Us
            </h3>

            <p className="mt-3 text-sm leading-6 text-green-100">
              Send us your questions or
              <br />
              product inquiries
            </p>

            <a
              href="mailto:info@agrohit.com"
              className="mt-4 inline-block break-all font-semibold text-green-300 transition hover:text-white"
            >
              mshakeelbrothersmshakeel@gmail.com
            </a>
          </div>

        </div>

        {/* Bottom Message */}
        <div className="mt-10 rounded-2xl border border-green-800 bg-green-900/40 px-6 py-8 text-center">
          <div className="text-4xl">
            🌱
          </div>

          <h3 className="mt-4 text-xl font-bold">
            Growing Better, Together
          </h3>

          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-green-100">
            Agrohit Zarai Markaz is committed to providing quality
            agricultural products to support farmers and better crop
            production.
          </p>
        </div>

      </div>
    </section>
  );
}