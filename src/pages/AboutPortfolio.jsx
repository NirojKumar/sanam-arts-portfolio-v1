function AboutPortfolio() {
  return (
    <main className=" p-20 relative overflow-x-hidden bg-[#f8f5f0] transition-colors duration-500 dark:bg-black">
      {/* Hero Section */}
      <section
        className="
          mx-auto
          flex
          min-h-[70vh]
          max-w-7xl
          flex-col
          items-center
          justify-center
          bg-cyan-700
          px-6
          text-center
          dark:bg-cyan-900
          rounded-full
         
        "
      >
        {/* Heading */}
        <h1
          className="
            text-5xl
            md:text-7xl
            text-white
          "
          style={{
            fontFamily: "'Caveat', cursive",
          }}
        >
          About Portfolio
        </h1>

        {/* Description */}
        <p
          className="
            mt-8
            max-w-3xl
            text-lg
            leading-relaxed
            text-white/90
            md:text-3xl
          "
          style={{
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          This portfolio features a collection of my traditional paintings,
          including both my recent works and some from earlier years.
        </p>
      </section>
    </main>
  );
}

export default AboutPortfolio;
