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
      <Filter />
      <main className="flex flex-col sm:flex-row gap-6 max-w[1210px] m-auto py-20">
        <div className="flex flex-col sm:flex-row gap-6 max-w[1210px] m-auto">
          <Card />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
