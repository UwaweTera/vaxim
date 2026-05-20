import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ShopPageContent from "@/components/shop/ShopPageContent";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <ShopPageContent />
      <Footer />
    </main>
  );
}
