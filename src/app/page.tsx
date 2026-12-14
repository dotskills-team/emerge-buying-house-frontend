import {
  Clients,
  GroupCompanies,
  ManufacturingStrength,
  Services,
  SourcingStrength,
} from '@/components/home/group-sections';
import { HeroSlider } from '@/components/home/hero-slider';
import {
  IntroSplit,
  ProductionTeaser,
  StatsBand,
} from '@/components/home/home-sections';
import { ProductProcess } from '@/components/home/product-process';
import { MarketingShell } from '@/components/layout/marketing-shell';
import { ProductShowcase } from '@/components/products/product-showcase';

/**
 * In the order of the client's brief: slider, about, manufacturing strength, sourcing strength,
 * services, manufacturing partners, products, clients, group companies. Vision, industries,
 * history and news live on their own pages.
 */
export default function HomePage() {
  return (
    <MarketingShell>
      <HeroSlider />
      <IntroSplit />
      <StatsBand />
      <Services />
      <GroupCompanies />
      <ManufacturingStrength />
      <SourcingStrength />
      <ProductProcess />
      <ProductionTeaser />
      <ProductShowcase />
      <Clients />
    </MarketingShell>
  );
}
