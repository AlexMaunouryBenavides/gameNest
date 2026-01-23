import Filter from "./Components/Filter";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import HomHero from "./Components/HomHero";

function Home() {
  return (
    <>
      <div className="bg-gamenest-deep-blue">
        <Header />
        <HomHero />
        <Filter />
        <Footer />
      </div>
    </>
  );
}

export default Home;
