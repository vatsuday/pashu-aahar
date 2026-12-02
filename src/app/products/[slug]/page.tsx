import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageStub } from "@/components/layout/PageStub";
import { getProductBySlug, products } from "@/data/products";

/** Every product page is generated at build time; unknown slugs 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return product ? { title: product.name.en, description: product.shortDescription.en } : {};
}

/** TEMPORARY — full product detail page is built in Milestone 3. */
export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <PageStub title={product.name.en} />;
}
