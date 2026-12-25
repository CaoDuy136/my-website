import type { Metadata } from "next";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { productRepository } from "@/lib/data/repository";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = productRepository.getBySlug(slug);
  if (!product) {
    return {
      title: "Chi tiết sản phẩm",
    };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
