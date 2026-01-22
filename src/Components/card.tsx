import eldenring from "../assets/Img/eldenring.png";
import { platforme, type Platform } from "../assets/Data/platforme";
import { useNavigate } from "react-router";
import { use, useEffect, useState } from "react";
interface GameData {
    id: number;
    title: string;
    releaseYear: number;
    platforms: string[];
}

export default function Card() {
  const navigate = useNavigate();
    const [gameData, setGameData] = useState<GameData | null>(null);
    useEffect(() => {
async function getData() {
    try {
        const response = await fetch('https://api.rawg.io/api/games/326243?key=7afd3393dedb4430ba2251e1e058588f');
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
}
getData();
  const handleCardClick = () => {
    navigate("/redirect");
  };

  return (
    <div 
      id="card" 
      className="w-60 h-80 bg-[#5CC8FF]/30 shadow-md overflow-hidden hover:shadow-xl duration-300 rounded-lg cursor-pointer active:scale-95 transition-transform"
      onClick={handleCardClick}
    >
        <img src={eldenring} alt="Elden Ring" className="w-full h-48 object-cover" />
        <div className="p-4">
            <h3 className=" canit text-white font-semibold mb-2">Elden Ring</h3>
            <p className=" canit text-white text-sm">2022</p>
            <div className="flex items-center mt-4 gap-2">
               
                <span className="text-white">Platforms:</span>
                {platforme.map((platform: Platform) => {
                    const Icon = platform.icon;
                    return <Icon key={platform.id} size={20} className="text-white" />;
                })}
            </div>
        </div>
    </div>
  );

}