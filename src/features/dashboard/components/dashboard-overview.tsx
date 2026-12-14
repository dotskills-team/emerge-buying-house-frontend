'use client';

import { useQuery } from '@tanstack/react-query';
import { Inbox, Newspaper, Package, Plus } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { usePermissions } from '@/features/auth/hooks/use-permissions';
import { listPosts } from '@/features/blog/services/blog.service';
import { useInquiryStats } from '@/features/inquiries/hooks/use-inquiries';
import { productKeys } from '@/features/products/hooks/use-products';
import { getProductStats } from '@/features/products/services/products.service';
import { StatCard } from './stat-card';

/** The first page: what needs attention and the two things staff add most. */
export function DashboardOverview() {
  const { user, can, canAny } = usePermissions();
  const seeInquiries = can('inquiries.read');
  const seeProducts = canAny(['products.read', 'products.manage']);
  const seePosts = canAny(['posts.read', 'posts.create']);

  const inquiries = useInquiryStats(seeInquiries);
  const products = useQuery({
    queryKey: productKeys.stats,
    queryFn: getProductStats,
    enabled: seeProducts,
  });
  const posts = useQuery({
    queryKey: ['overview', 'posts'],
    queryFn: () => listPosts({ page: 1, limit: 1 }),
    enabled: seePosts,
  });

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-h2 font-semibold tracking-tight">Welcome, {user.name.split(' ')[0]}</h1>
        <div className="flex flex-col gap-2 sm:flex-row">
          {can('products.manage') && (
            <ButtonLink href="/dashboard/products/new">
              <Plus size={16} aria-hidden /> New product
            </ButtonLink>
          )}
          {can('posts.create') && (
            <ButtonLink href="/dashboard/blog/new" variant="secondary">
              <Plus size={16} aria-hidden /> New post
            </ButtonLink>
          )}
        </div>
      </div>

      <section aria-label="Key figures" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {seeInquiries && (
          <StatCard
            label="New inquiries"
            value={inquiries.data?.new}
            loading={inquiries.isPending}
            failed={inquiries.isError}
            icon={Inbox}
            tone="amber"
            href="/dashboard/inquiries"
            hint="Not opened yet"
          />
        )}
        {seeProducts && (
          <StatCard
            label="Products"
            value={products.data?.all}
            loading={products.isPending}
            failed={products.isError}
            icon={Package}
            tone="blue"
            href="/dashboard/products"
            hint="In the catalogue"
          />
        )}
        {seePosts && (
          <StatCard
            label="Blog posts"
            value={posts.data?.meta.total}
            loading={posts.isPending}
            failed={posts.isError}
            icon={Newspaper}
            tone="violet"
            href="/dashboard/blog"
            hint="Published and drafts"
          />
        )}
      </section>
    </div>
  );
}
