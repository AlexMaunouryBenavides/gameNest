import hero from "../assets/Img/hero.png";
import Button from "./Button";

export default function HomHero() {
  return (
    <div className="h-[90vh] relative sm:flex flex-1  flex-row-reverse items-center">
      <img
        className="object-cover h-75 w-auto md:h-148.75"
        src={hero}
        alt="a knight near his horse looking a castle"
      />
      <div className="flex flex-col items-center gap-6 py-6 sm:absolute md:items-baseline md:left-[10%]">
        <h2 className="text-white text-2xl font-michroma max-w-[70%] md:max-w-[50%] text-center md:text-6xl lg:text-[96px] md:text-left">
          Toute la culture gaming en un seul endroit
        </h2>
        <Button title={"Voir les jeux"} />
      </div>
    </div>
  );
}
