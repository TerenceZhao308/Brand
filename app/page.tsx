import Header from "@/components/Header";
import {
  Collection,
  Craftsmanship,
  Footer,
  FragranceNotes,
  Hero,
  Lifestyle,
  ProductStory,
  Reviews,
  StoreLocation
} from "@/components/LandingSections";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F6F1EA] text-[#1D1D1B]">
      <Header />
      <Hero />
      <ProductStory />
      <FragranceNotes />
      <Collection />
      <Craftsmanship />
      <Lifestyle />
      <Reviews />
      <Footer />
      <StoreLocation />
    </main>
  );
}
