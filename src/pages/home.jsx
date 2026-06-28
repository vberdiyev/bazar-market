import Navigation from "../components/navigation"
import { DoubleRow, NewCollectionsSection, DiscountSection, RecommendedLinks, CategoryFooterGrid} from '../components/ProductSection';
import { Partners } from "../components/ProductSection";
import { BannerSec } from "../components/ProductSection";
import { PromoBanners } from "../components/ProductSection";
import { Footer } from "../components/ProductSection";
import { PromoGridSection } from "../components/ProductSection";
import { ChefSection } from "../components/ProductSection";
import { ExtraBanners } from "../components/ProductSection";
import Registration from "../components/reg";


export default function Home() {
  return (
    <>
      <Navigation />
      <PromoGridSection />
      <DoubleRow title="Discounts & Promotions" />
      <NewCollectionsSection />
      <Partners />
      <BannerSec />
      <ChefSection />
      <ExtraBanners />
      <PromoBanners />
      <DiscountSection />
      <RecommendedLinks />
      <CategoryFooterGrid />
      <Footer />
    </>
  )
}