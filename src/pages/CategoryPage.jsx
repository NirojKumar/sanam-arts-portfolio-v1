import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { categories } from "@/lib/artData";

import CategoryHero from "@/components/gallery/CategoryHero";
import ArtworkCard from "@/components/gallery/ArtworkCard";

function CategoryPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    return (
      <div className="flex min-h-screen items-center justify-center dark:text-white">
        Category Not Found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f5f0] py-10 dark:bg-black">
      {/* Back Button */}
      <div className="mx-auto mb-10 max-w-7xl px-4">
        <button
          onClick={() => navigate(-1)}
          className="
            flex
            items-center
            gap-2
            rounded-full
            border
            border-zinc-300
            px-5
            py-2
            transition-all
            duration-300
            hover:scale-105
            dark:border-white/10
            dark:text-white
          "
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      {/* HERO */}
      <CategoryHero category={category} />

      {/* Gallery */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {category.artworks.map((artwork) => (
            <div key={artwork.id} className="mb-5 break-inside-avoid">
              <ArtworkCard artwork={artwork} category={category} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default CategoryPage;
