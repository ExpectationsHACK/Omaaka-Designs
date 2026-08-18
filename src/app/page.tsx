import Hero from "@/components/Hero";
import NewArrivalsGrid from "@/components/NewArrivalsGrid";
import CollectionTiles from "@/components/CollectionTiles";
import CategoryBanner from "@/components/CategoryBanner";
import AccessoriesCarousel from "@/components/AccessoriesCarousel";
import Newsletter from "@/components/Newsletter";
import { getNewArrivals, getBackInStock, getAccessories } from "@/lib/products";

export default async function Home() {
  const [newItems, backInStockItems, accessories] = await Promise.all([
    getNewArrivals(),
    getBackInStock(),
    getAccessories(),
  ]);

  return (
    <>
      <Hero />
      <NewArrivalsGrid newItems={newItems} backInStockItems={backInStockItems} />
      <CollectionTiles />
      <CategoryBanner />
      <AccessoriesCarousel items={accessories} />
      <Newsletter />
    </>
  );
}
