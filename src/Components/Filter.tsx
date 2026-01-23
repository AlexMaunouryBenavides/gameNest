import { platforms } from "../assets/Data/plateform";
export default function Filter() {
  return (
    <div className="flex flex-col items-center gap-10 py-10 ">
      <div className="text-white flex gap-11  ">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          return (
            <div className="bg-gamenest-blue/30 rounded-xl h-22.5 w-22.5 flex items-center justify-center">
              <Icon size={80} />
            </div>
          );
        })}
      </div>

      <input
        className="placeholder-gamenest-blue/50 max-w-5xl text-white w-[90%] bg-gamenest-blue/30 rounded-lg shadow-neon py-2.5 px-5 border-gamenest-blue/30 border outline-gamenest-blue"
        type="text"
        placeholder="Filtre"
      />
    </div>
  );
}
