import { type IgameData } from "./fetch";
import GameCard from "./GameCard";

type Props = {
  games: IgameData[];
};

export default function CardList({ games }: Props) {
  return (
    <div className="flex flex-wrap gap-6 justify-center w-full">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
