import ReactPlayer from "react-player";
import img from "../assets/Img/eldenring.png";
export default function Preview() {
  return (
    <div className="max-w-300 md:py-20 py-10 m-auto flex flex-col gap-5 md:gap-10">
      <h3 className="text-white text-4xl font-michroma md:mb-10">Preview</h3>
      <div className="flex justify-center items-center">
        <ReactPlayer
          src="https://www.youtube.com/watch?v=6Xqdrj0lACA"
          controls
          volume={0.3}
          style={{ width: "100%", height: "50vh" }}
        />
      </div>
      <div className=" flex flex-col gap-10 md:gap-20">
        <img className="md:w-1/2" src={img} alt="" />
        <img className="md:w-1/2 self-end" src={img} alt="" />
      </div>
    </div>
  );
}
