import Header from "../Components/Header";
import GameHero from "../Components/GameHero";
import Preview from "../Components/Preview";
import Footer from "../Components/Footer";
export default function Game( ) {

// const {gameData, loading, error } = useFetchGame("https://api.rawg.io/api/game/?key=7afd3393dedb4430ba2251e1e058588f")


    return (
        <>
            <Header />
            <GameHero />
            <Preview />
            <Footer />
        </>
    )
}