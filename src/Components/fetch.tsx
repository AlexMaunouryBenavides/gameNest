
import {useEffect, useState} from "react";

interface Platform {
    platform: {
        id: number;
        name: string;
        slug: string;
    };
}

export interface IgameData {
    id: number;
    name: string;
    background_image: string;
    released: string;
    rating: number;
    platforms: Platform[];
}


export function useFetchGame(url : string) {
    const [gameData, setGameData] = useState<IgameData[]>([]) 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("")
    useEffect(() => {
                   
        async function getData() {
            setLoading(true)
            try {
                const response = await fetch(url);
                const json = await response.json();
                 setGameData(json.results ?? [])
            }
            catch (err : any) {
                setError(err)
            }
            finally {setLoading(false)
        }
    }  
        getData();
    }, [url]);

    return {gameData, error, loading}
}