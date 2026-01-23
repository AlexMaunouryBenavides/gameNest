import Footer from "./Components/Footer";
import Header from "./Components/Header";
import HomHero from "./Components/HomHero";
import Preview from "./Components/Preview";

function Home() {
  return (
    <>
      <div className="bg-gamenest-deep-blue">
        <Header />
        <HomHero />

        <Footer />
      </div>
    </>
  );
}

export default Home;
