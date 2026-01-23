import type { IconType } from "react-icons";
import { FaPlaystation, FaXbox, FaWindows } from "react-icons/fa";

export interface Platform {
  id: number;
  name: string;
  icon: IconType;
}

export const platforms: Platform[] = [
  {
    id: 1,
    name: "Xbox",
    icon: FaXbox,
  },
  {
    id: 2,
    name: "Playstation",
    icon: FaPlaystation,
  },
  {
    id: 3,
    name: "Windows",
    icon: FaWindows,
  },
];
