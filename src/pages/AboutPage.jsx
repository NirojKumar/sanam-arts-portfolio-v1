// AboutPage.jsx
import { ModeToggle } from "@/components/mode-toggle";

function AboutPage() {
  return (
    <main className="relative overflow-x-hidden bg-[#f8f5f0] px-6 py-12 transition-colors duration-500 dark:bg-black">

      <section className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Left Content */}
        <div className="order-2 lg:order-1">
          {/* Heading */}
          <h1
            className="
              mb-8
              text-5xl
              md:text-6xl
              text-[#6b4c3b]
              dark:text-[#d6b8a5]
            "
            style={{
              fontFamily: "'Caveat', cursive",
            }}
          >
            About Me
          </h1>

          {/* Content */}
          <div className="space-y-8 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-xl">
            <p>
              Hi, I’m{" "}
              <span className="font-bold text-black dark:text-white">
                Sanam
              </span>
              , a passionate artist who loves expressing emotions, stories, and
              nature through colors and creativity.
            </p>

            <p>
              My artistic journey started from childhood, inspired by the beauty
              of traditional art and the peaceful connection between imagination
              and canvas. Over the years, I have explored watercolor, acrylic,
              oil painting, gouache, poster color, and ink artworks.
            </p>

            <p>
              I enjoy creating artworks that feel soulful, poetic, and
              emotionally connected. Every painting is an exploration of
              texture, light, color harmony, and storytelling.
            </p>

            <p>
              My goal is to create meaningful artworks that inspire people,
              evoke emotions, and celebrate the beauty of art in everyday life.
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="order-1 flex justify-center lg:order-2">
          <div className="group relative overflow-hidden rounded-[2rem]">
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1400&auto=format&fit=crop"
              alt="Artist Painting"
              className="
                h-[450px]
                w-full
                max-w-lg
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
                md:h-[650px]
              "
            />

            {/* Soft Overlay */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-black/20
                via-transparent
                to-transparent
              "
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
