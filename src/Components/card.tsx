
import { platforme } from "../assets/Data/platforme";
import { useNavigate } from "react-router";
import { useFetchGame } from "./fetch";


export default function Card( ) {
  const navigate = useNavigate();
  const gameData = useFetchGame();
  

  const handleCardClick = () => {
    navigate("/redirect");
  };

  return (
    <div 
      id="card" 
      className="w-full max-w-xs sm:max-w-sm bg-[#5CC8FF]/30 shadow-md overflow-hidden hover:shadow-xl duration-300 rounded-lg cursor-pointer active:scale-95 transition-transform"
      onClick={handleCardClick}
    >
        <img src={gameData ? gameData.image : "loading"} alt={gameData ? gameData.title : "Loading..."} className="w-full h-40 sm:h-48 object-cover" />
        <div className="p-3 sm:p-4">
            <h3 className="canit text-white font-semibold text-sm sm:text-base truncate">{gameData ? gameData.title : "Loading..."}</h3>
            <p className="canit text-white/80 text-xs sm:text-sm">{gameData ? gameData.releaseYear : "Loading..."}</p>
            <div className="flex items-center flex-wrap gap-2 mt-2">
                <span className="text-white text-xs sm:text-sm">Platforms:</span>
                {gameData?.platforms
                  .filter((platform: string, _index: number, arr: string[]) => {
                    const hasPC = arr.some(p => p.toLowerCase() === 'pc');
                    const isMac = platform.toLowerCase().includes('mac');
                    return !(hasPC && isMac);
                  })
                  .map((platform: string, index: number) => {
                    const matched = platforme.find(p => platform.toLowerCase().includes(p.name.toLowerCase()));
                    const Icon = matched ? matched.icon : null;
                    return (
                      <span key={index} className="text-white flex items-center gap-1 text-sm sm:text-base">
                        {Icon ? <Icon /> : platform}
                      </span>
                    );
                  })}
            </div>
        </div>
    </div>
  );

}