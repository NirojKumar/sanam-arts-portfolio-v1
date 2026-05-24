import CategorySection from "@/components/gallery/CategorySection";
import { categories } from "@/lib/artData";

function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#f8f5f0] py-10 dark:bg-black">
      <div
        className="
          space-y-20

          md:space-y-28
        "
      >
        {categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </div>
    </main>
  );
}

export default GalleryPage;
