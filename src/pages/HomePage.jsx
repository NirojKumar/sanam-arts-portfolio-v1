// HomePage.jsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const paintings = [
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1578926288207-a90a5366759d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop",
];

function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5f0] px-4 py-10 transition-colors duration-500 dark:bg-black">
      

      {/* Hero Section */}
      <section className="mx-auto flex max-w-7xl flex-col items-center justify-center text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-400">
          Sanam's Art Collection
        </p>

        <h1
          className="
            max-w-5xl
            text-5xl
            sm:text-6xl
            md:text-7xl
            lg:text-8xl
            leading-none
            text-zinc-900
            dark:text-white
          "
          style={{
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          Painting Portfolio{" "}
          <span className="block text-cyan-700 dark:text-cyan-400">
            Crafted with Emotion
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 md:text-lg">
          Explore a curated collection of watercolor, acrylic, oil, gouache, and
          ink artworks designed with creativity, elegance, and storytelling.
        </p>
      </section>

      {/* Carousel Section */}
      <section className="mx-auto mt-16 max-w-6xl">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {paintings.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="group relative overflow-hidden rounded-3xl">
                  {/* Image */}
                  <img
                    src={image}
                    alt={`Painting ${index + 1}`}
                    className="
                      h-[450px]
                      w-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-110
                    "
                  />

                  {/* Overlay */}
                  <div
                    className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-black/70
                      via-black/10
                      to-transparent
                    "
                  />

                  {/* Text */}
                  <div className="absolute bottom-0 p-6">
                    <p className="text-sm uppercase tracking-widest text-cyan-300">
                      Artwork #{index + 1}
                    </p>

                    <h2
                      className="text-3xl text-white"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                      }}
                    >
                      Creative Expression
                    </h2>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Controls */}
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </section>

      {/* Bottom Quote */}
      <section className="mx-auto mt-24 max-w-4xl text-center">
        <h2
          className="
            text-3xl
            md:text-5xl
            leading-snug
            text-zinc-800
            dark:text-zinc-200
          "
          style={{
            fontFamily: "'Caveat', cursive",
          }}
        >
          “Art enables us to find ourselves and lose ourselves at the same
          time.”
        </h2>
      </section>
    </main>
  );
}

export default HomePage;
