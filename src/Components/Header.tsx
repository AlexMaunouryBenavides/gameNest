import { socials } from "../assets/Data/socials";
import logo from "../assets/Img/logo.png";

export default function Header() {
  return (
    <header className="bg-blue-50">
      <div className="flex items-center justify-between  px-2.5 py-2.5 lg:max-w-[1100px] md:m-auto">
        <img className="h-8.75 md:h-12.5" src={logo} alt="game nest logo" />
        <h1 className="font-nosifer text-xl md:text-4xl">GAMENEST</h1>
        <div className="flex items-center gap-2.5">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a key={social.id} href={social.url} target="_blank" aria-label={social.name}>
                <Icon size={25} />
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
