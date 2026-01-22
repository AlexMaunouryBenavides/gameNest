import { FaPlaystation } from "react-icons/fa";
import { FaXbox } from "react-icons/fa";
import { FaComputer } from "react-icons/fa6";
import type { IconType } from "react-icons";
export interface Platform {
    id: number;
    name: string;
    icon: IconType;
    }
export const platforme: Platform[] = [
    {
        id: 1,
        name: "PlayStation",
        icon: FaPlaystation,
    },
    {
        id: 2,
        name: "Xbox",
        icon: FaXbox,
    },
    {
        id: 3,
        name: "PC",
        icon: FaComputer,
    },
];