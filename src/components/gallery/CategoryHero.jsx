function CategoryHero({ category }) {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <div
        className="
          grid
          items-center
          gap-10

          lg:grid-cols-2
        "
      >
        {/* Left */}
        <div>
          {/* Badge */}
          <div
            className="
              mb-5
              inline-flex
              items-center
              rounded-full
              border
              border-zinc-300
              px-4
              py-1
              text-xs
              dark:border-white/10
              dark:text-zinc-300

              sm:text-sm
            "
          >
            Featured Collection
          </div>

          {/* Title */}
          <h1
            className="
              text-5xl
              leading-none
              text-[#6b4c3b]
              dark:text-[#d6b8a5]

              sm:text-6xl
              md:text-7xl
              lg:text-8xl
            "
            style={{
              fontFamily: "'Caveat', cursive",
            }}
          >
            {category.title}
          </h1>

          {/* Description */}
          <p
            className="
              mt-6
              max-w-xl
              text-base
              leading-relaxed
              text-zinc-700
              dark:text-zinc-300

              sm:text-lg
            "
          >
            {category.description}
          </p>

          {/* Stats */}
          <div
            className="
              mt-10
              grid
              grid-cols-2
              gap-6

              sm:flex
              sm:flex-wrap
              sm:gap-10
            "
          >
            <div>
              <h2 className="text-2xl font-bold dark:text-white sm:text-3xl">
                {category.artworks.length}+
              </h2>

              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Artworks
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold dark:text-white sm:text-3xl">
                {category.year}
              </h2>

              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Collection
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold dark:text-white sm:text-3xl">
                100%
              </h2>

              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Original
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="group relative overflow-hidden rounded-[2rem]">
          {/* Overlay */}
          <div
            className="
              absolute
              inset-0
              z-10
              bg-gradient-to-t
              from-black/40
              via-transparent
              to-transparent
            "
          />

          <img
            src={category.cover}
            alt={category.title}
            className="
              h-[350px]
              w-full
              object-cover
              transition-transform
              duration-700
              group-hover:scale-105

              sm:h-[450px]
              md:h-[550px]
              lg:h-[700px]
            "
          />

          {/* Floating Card */}
          <div
            className="
              absolute
              bottom-4
              left-4
              z-20
              rounded-2xl
              bg-white/10
              px-4
              py-3
              backdrop-blur-xl

              sm:bottom-6
              sm:left-6
              sm:px-5
            "
          >
            <p className="text-xs text-white/70 sm:text-sm">Collection Type</p>

            <h3 className="text-lg font-semibold text-white sm:text-xl">
              {category.type}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoryHero;
