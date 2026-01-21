import { socials } from "../assets/Data/socials";
import logo from "../assets/Img/logo.png";

export default function Header() {
  return (
    <div className="flex items-center bg-blue-50 justify-between px-2.5 h-12.5">
      <img className="h-8.75" src={logo} alt="game nest logo" />
      <h1 className="font-nosifer text-xl">GAMENEST</h1>
      <div className="flex items-center gap-1">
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
  );
}
