import { platforms } from "../assets/Data/plateform";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  platform: string | null;
  setPlatform: (v: string | null) => void;
};

export default function Filter({ search, setSearch, platform, setPlatform }: Props) {
  const handlePlatformClick = (name: string) => {
    if (platform === name) {
      setPlatform(null);
    } else {
      setPlatform(name);
    }
  };

  return (
    <div className="flex flex-col items-center gap-10 py-10">
      <div className="text-white flex gap-11">
        {platforms.map((p) => {
          const Icon = p.icon;
          const isActive = platform === p.name;

          return (
            <div
              key={p.name}
              onClick={() => handlePlatformClick(p.name)}
              className={`bg-gamenest-blue/30 rounded-xl h-22.5 w-22.5 flex items-center justify-center cursor-pointer transition
                ${isActive ? "ring-4 ring-gamenest-blue scale-105" : "opacity-60 hover:opacity-100"}
              `}
            >
              <Icon size={80} />
            </div>
          );
        })}
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="placeholder-gamenest-blue/50 max-w-5xl text-white w-[90%] bg-gamenest-blue/30 rounded-lg shadow-neon py-2.5 px-5 border-gamenest-blue/30 border outline-gamenest-blue"
        type="text"
        placeholder="Filtre par nom..."
      />
    </div>
  );
}
