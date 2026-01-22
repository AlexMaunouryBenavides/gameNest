export default function Button({ title }: { title: string }) {
  return (
    <button className="bg-gamenest-blue text-gamenest-deep-blue py-3.5 px-20 rounded-full shadow-neon text-[16px] font-kanit ">
      {title}
    </button>
  );
}
