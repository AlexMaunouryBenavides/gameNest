import type { IconType } from "react-icons";
import { FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

export interface SocialLink {
  id: number;
  name: string;
  url: string;
  icon: IconType;
}

export const socials: SocialLink[] = [
  {
    id: 1,
    name: "Instagram",
    url: "https://www.instagram.com/",
    icon: FaInstagram,
  },
  {
    id: 2,
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    icon: FaLinkedin,
  },
  {
    id: 3,
    name: "YouTube",
    url: "https://www.youtube.com/",
    icon: FaYoutube,
  },
];
