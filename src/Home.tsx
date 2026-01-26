import Filter from "./Components/Filter";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import CardList from "./Components/CarList";
import HomHero from "./Components/HomHero";
import { useState, useMemo } from "react";
import { useFetchGame } from "./Components/fetch";

function Home() {
  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState<string | null>(null);

  const { gameData, loading, error } = useFetchGame(
    "https://api.rawg.io/api/games?key=7afd3393dedb4430ba2251e1e058588f",
  );
  const filteredGames = useMemo(() => {
    return gameData.filter((game) => {
      const matchName = game.name.toLowerCase().includes(search.toLowerCase());

      const matchPlatform = platform
        ? game.platforms?.some((p) =>
            p.platform.name.toLowerCase().includes(platform.toLowerCase()),
          )
        : true;

      return matchName && matchPlatform;
    });
  }, [gameData, search, platform]);

  return (
    <div className="bg-gamenest-deep-blue min-h-screen flex flex-col">
      <Header />
      <HomHero />
      <Filter search={search} setSearch={setSearch} platform={platform} setPlatform={setPlatform} />
      <main className="flex flex-col sm:flex-row gap-6 max-w-302.5 m-auto py-20">
        {loading && <div className="text-white">Loading...</div>}
        {error && <div className="text-red-500">Error loading games</div>}

        {!loading && !error && <CardList games={filteredGames} />}
      </main>
      <Footer />
    </div>
  );
}

export default Home;
