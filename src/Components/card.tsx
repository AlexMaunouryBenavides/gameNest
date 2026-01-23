import React from "react";import { platforme } from "../assets/Data/platforme";
import { useNavigate } from "react-router";
import { useFetchGame, type IgameData } from "./fetch";

export default function Card() {
  const navigate = useNavigate();
  const { gameData, loading, error } = useFetchGame("https://api.rawg.io/api/games?key=7afd3393dedb4430ba2251e1e058588f");

  const handleCardClick = () => {
    navigate(`/game`);
  };

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error loading games</div>;
  }

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {gameData.map((game: IgameData) => (
        <div
          key={game.id}
          id="card"
          className="w-[380px] h-[285px] max-w-xs sm:max-w-sm bg-[#5CC8FF]/30 shadow-md overflow-hidden hover:shadow-xl duration-300 rounded-lg cursor-pointer active:scale-95 transition-transform"
          onClick={() => handleCardClick(/*game.id)*/)}
        >
          <img
            src={game.background_image || "https://via.placeholder.com/380x160"}
            alt={game.name}
            className="w-full h-40 sm:h-48 object-cover"
          />
          <div className="p-3 sm:p-4">
            <h3 className="canit text-white font-semibold text-sm sm:text-base truncate">
              {game.name}
            </h3>
            <p className="canit text-white/80 text-xs sm:text-sm">
              {game.released ? new Date(game.released).getFullYear() : "N/A"}
            </p>
            <div className="flex items-center flex-wrap gap-2 mt-2">
              <span className="text-white text-xs sm:text-sm">Platforms:</span>
              {(() => {
                const seenIcons = new Set<string>();
                const computerPlatforms = ["pc", "linux", "macos"];
                return game.platforms
                  ?.map((p) => {
                    const platformName = p.platform.name;
                    const matched = platforme.find((plat) =>
                      platformName.toLowerCase().includes(plat.name.toLowerCase())
                    );
                    const isComputer = computerPlatforms.some((cp) =>
                      platformName.toLowerCase().includes(cp)
                    );
                    return { platformName, matched, isComputer };
                  })
                  .filter(({ matched, isComputer }) => {
                    if (isComputer) {
                      if (seenIcons.has("computer")) return false;
                      seenIcons.add("computer");
                      return true;
                    }
                    if (matched) {
                      if (seenIcons.has(matched.name)) return false;
                      seenIcons.add(matched.name);
                      return true;
                    }
                    return true;
                  })
                  .map(({ platformName, matched, isComputer }, index) => {
                    const Icon = matched ? matched.icon : null;
                    const pcIcon = platforme.find((p) => p.name === "PC")?.icon;
                    return (
                      <span
                        key={index}
                        className="text-white flex items-center gap-1 text-sm sm:text-base"
                      >
                        {isComputer && pcIcon ? <>{React.createElement(pcIcon)}</> : Icon ? <Icon /> : platformName}
                      </span>
                    );
                  });
              })()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}