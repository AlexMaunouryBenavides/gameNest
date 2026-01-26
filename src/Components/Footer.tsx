import { socials } from "../assets/Data/socials";
export default function Footer() {
  return (
    <footer className="bg-gamenest-blue text-gamenest-deep-blue">
      <div className=" py-10 flex flex-col items-center text-center md:flex-row md:justify-between md:max-w-300 md:m-auto">
        <ul className="font-kanit text-[14px] flex flex-col gap-2.5 pt-9 md:flex-row md:pt-0">
          <li>Conditions de ventes</li>
          <li>Politique de confidentialité</li>
          <li>Programme d'affiliation</li>
          <li>Nous contacter</li>
        </ul>
        <div className="flex flex-col items-center gap-1 pt-10 md:pt-0 lg:flex-row lg:gap-10">
          <p>Rejoingez notre communauté</p>
          <div className="flex items-center gap-2.5 ">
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
      </div>
    </footer>
  );
}
