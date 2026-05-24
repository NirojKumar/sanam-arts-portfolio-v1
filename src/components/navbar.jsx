import { ModeToggle } from "./mode-toggle";

export default function Navbar() {
  return (
    <header className="w-full overflow-x-hidden bg-[#f8f5f0] px-4 py-10 transition-colors duration-500 dark:bg-black">
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-4">
        {/* Left Spacer */}
        <div className="hidden w-10 md:block" />

        {/* Center Content */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          {/* Top Text */}
          <h2
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              leading-none
              font-light
              tracking-wide
              text-[#6b4c3b]
              dark:text-[#d6b8a5]
            "
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Painting
          </h2>

          {/* Main Title */}
          <h1
            className="
              -mt-2
              text-5xl
              sm:text-6xl
              md:text-7xl
              lg:text-8xl
              xl:text-9xl
              leading-none
              tracking-tight
              text-cyan-700
              dark:text-cyan-400
              break-words
            "
            style={{
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            Portfolio
          </h1>

          {/* Subtitle */}
          <p className="mt-3 max-w-2xl px-2 text-[10px] sm:text-sm md:text-base text-zinc-700 dark:text-zinc-300">
            Oil Painting, Acrylic, Gouache, Postercolor, Watercolor, Ink, and
            Pen
          </p>
        </div>
      </div>
    </header>
  );
}
