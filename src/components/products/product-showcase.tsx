import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/products/product-card';
import { SectionHeading } from '@/components/site/section-heading';
import { Container } from '@/components/ui/container';
import { getPublic } from '@/lib/server-api';
import type { ProductListResult } from '@/types/product';

/**
 * Published products from the dashboard (featured first, then display order, then newest).
 * Renders nothing when there are none or the API is unavailable, so the page around it still works.
 */
export async function ProductShowcase({ limit = 8 }: { limit?: number }) {
  const result = await getPublic<ProductListResult>(`/products?limit=${limit}`).catch(() => null);
  if (!result?.items.length) return null;

  return (
    <section aria-label="Latest products" className="bg-surface-muted py-16 sm:py-20 2xl:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Catalogue" title="Explore our products." />
          <Link
            href="/products#catalogue"
            className="group text-primary inline-flex shrink-0 items-center gap-2 text-sm font-semibold"
          >
            View all products
            <ArrowRight
              size={16}
              aria-hidden
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {result.items.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
