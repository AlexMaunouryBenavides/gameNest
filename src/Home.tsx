import Filter from "./Components/Filter";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Card from "./Components/card";
import HomHero from "./Components/HomHero";
function Home() {
  return (
    <div className="bg-[#081318] min-h-screen flex flex-col">
      <Header />
      <HomHero />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
          <Card />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
