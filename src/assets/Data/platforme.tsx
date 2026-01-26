import { FaPlaystation } from "react-icons/fa";
import { BsNintendoSwitch } from "react-icons/bs";
import { FaXbox } from "react-icons/fa";
import { FaComputer } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { FaAppStoreIos } from "react-icons/fa";
import { IoLogoAndroid } from "react-icons/io";
import { FaLinux } from "react-icons/fa";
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
    {
        id: 4,
        name: "Nintendo",
        icon: BsNintendoSwitch,
    },
    {
        id: 5,
        name: "iOS",
        icon: FaAppStoreIos,
    },
    {
        id: 6,
        name: "macOS",
        icon: FaComputer,
    },
    {
        id: 7,
        name: "android",
        icon: IoLogoAndroid,
    },
    {
        id: 8,
        name: "Linux",
        icon: FaLinux,
    }
];