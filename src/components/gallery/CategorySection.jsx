import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import ArtworkCard from "./ArtworkCard";

function CategorySection({ category }) {
  return (
    <section className="mx-auto max-w-7xl px-4">
      {/* Header */}
      <div
        className="
          mb-8
          flex
          flex-col
          gap-5

          md:mb-10
          md:flex-row
          md:items-center
          md:justify-between
        "
      >
        {/* Left */}
        <div>
          <h1
            className="
              text-4xl
              leading-none
              text-[#6b4c3b]
              dark:text-[#d6b8a5]

              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
            style={{
              fontFamily: "'Caveat', cursive",
            }}
          >
            {category.title}
          </h1>

          <p
            className="
              mt-3
              max-w-2xl
              text-sm
              leading-relaxed
              text-zinc-600
              dark:text-zinc-300

              sm:text-base
            "
          >
            {category.description}
          </p>
        </div>

        {/* Button */}
        <Link
          to={`/gallery/${category.slug}`}
          className="
            flex
            w-fit
            items-center
            gap-2
            rounded-full
            border
            border-zinc-300
            px-5
            py-2
            text-sm
            transition-all
            duration-300
            hover:bg-black
            hover:text-white
            dark:border-white/10
            dark:text-zinc-300
            dark:hover:bg-white
            dark:hover:text-black
          "
        >
          View All
          <ArrowUpRight size={18} />
        </Link>
      </div>

      {/* Responsive Layout */}
      <div
        className="
          grid
          gap-5

          lg:grid-cols-2
        "
      >
        {/* Artwork Grid */}
        <div
          className="
            grid
            grid-cols-1
            gap-5

            sm:grid-cols-2
          "
        >
          {category.artworks.slice(0, 4).map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              category={category}
            />
          ))}
        </div>

        {/* Cover Image */}
        <div className="overflow-hidden rounded-[2rem]">
          <img
            src={category.cover}
            alt={category.title}
            className="
              h-[300px]
              w-full
              object-cover
              transition-transform
              duration-700
              hover:scale-105

              sm:h-[400px]
              md:h-[500px]
              lg:h-full
            "
          />
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
