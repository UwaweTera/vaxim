import BrandPartners from "@/components/BrandPartners";
import CollectionBanners from "@/components/CollectionBanners";
import CustomerFeedbackSection from "@/components/CustomerFeedbackSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NewsletterCta from "@/components/NewsletterCta";
import Hero from "@/components/Hero";
import NewArrivalSection from "@/components/NewArrivalSection";
import SummerSaleBanner from "@/components/SummerSaleBanner";
import TrendingProductsSection from "@/components/TrendingProductsSection";
import TrustBar from "@/components/TrustBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBar />
      <NewArrivalSection />
      <SummerSaleBanner />
      <TrendingProductsSection />
      <CollectionBanners />
      <CustomerFeedbackSection />
      <NewsletterCta />
      <BrandPartners />
      <Footer />
    </main>
  );
}
