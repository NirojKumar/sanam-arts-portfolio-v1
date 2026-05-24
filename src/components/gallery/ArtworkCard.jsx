function ArtworkCard({ artwork, category }) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-[1.5rem]
        bg-white
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-1
        dark:bg-zinc-900
      "
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="
            h-[260px]
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105

            sm:h-[320px]
            md:h-[380px]
            lg:h-[420px]
          "
        />
      </div>

      {/* Details */}
      <div className="p-4 sm:p-5">
        <h2
          className="
            text-lg
            font-semibold
            dark:text-white

            sm:text-xl
            md:text-2xl
          "
        >
          {artwork.title}
        </h2>

        <p
          className="
            mt-2
            text-sm
            text-zinc-700
            dark:text-zinc-300

            sm:text-base
          "
        >
          {category.type}
        </p>

        <p
          className="
            text-sm
            text-zinc-700
            dark:text-zinc-300

            sm:text-base
          "
        >
          {category.year}
        </p>
      </div>
    </div>
  );
}

export default ArtworkCard;
