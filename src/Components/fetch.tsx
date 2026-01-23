import {useEffect, useState} from "react";

export interface GameData {
    id: number;
    title: string;
    releaseYear: number;
    platforms: string[];
    image?: string;
}

export function useFetchGame() {
    const [gameData, setGameData] = useState<GameData | null>(null);
    
    useEffect(() => {
        async function getData() {
            try {
                const response = await fetch(`https://api.rawg.io/api/games/?key=7afd3393dedb4430ba2251e1e058588f`);
                const data = await response.json();
                setGameData({
                    id: data.id,
                    title: data.name,
                    releaseYear: new Date(data.released).getFullYear(),
                    platforms: data.platforms.map((p: any) => p.platform.name),
                    image: data.background_image,
                });
            }
            catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        getData();
    }, []);

    return gameData;
}