import { HeroCarousel } from "@/components/homepage/HeroCarousel";
import { AboutPreview } from "@/components/homepage/AboutPreview";
import { ProductShowcase } from "@/components/homepage/ProductShowcase";
import { NetworkStats } from "@/components/homepage/NetworkStats";
import { WhyChooseUs } from "@/components/homepage/WhyChooseUs";
import { ManufacturingPreview } from "@/components/homepage/ManufacturingPreview";
import { FarmerCornerPreview } from "@/components/homepage/FarmerCornerPreview";
import { GalleryPreview } from "@/components/homepage/GalleryPreview";
import { DistributorCta } from "@/components/homepage/DistributorCta";
import { ContactPreview } from "@/components/homepage/ContactPreview";
import { banners } from "@/data/banners";
import { products } from "@/data/products";
import { networkStats } from "@/data/network";
import { brandValues } from "@/data/values";
import { manufacturingSteps } from "@/data/manufacturing";
import { articles } from "@/data/articles";
import { galleryCategories, galleryItems } from "@/data/gallery";

/**
 * Homepage. Data is loaded here (server side, at build time) and passed down,
 * so sections stay presentational and the data source can later become an API.
 */
export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={banners} />
      <AboutPreview />
      <ProductShowcase products={products} />
      <NetworkStats stats={networkStats} />
      <WhyChooseUs values={brandValues} />
      <ManufacturingPreview steps={manufacturingSteps} />
      <FarmerCornerPreview articles={articles} />
      <GalleryPreview items={galleryItems} categories={galleryCategories} />
      <DistributorCta />
      <ContactPreview />
    </>
  );
}
