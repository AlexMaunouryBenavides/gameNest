import Header from "../Components/Header";
import Footer from "../Components/Footer";

export default function Redirect() {
  return (
    <>
      <Header />
      <main className="bg-black text-white font-michroma text-center flex flex-col justify-center items-center font-bold sm:h-[90vh] sm:bg-no-repeat sm:bg-cover sm:bg-position-[center_top_10%] sm:bg-[url('./assets/Img/404-pic.png')]">

        <div className="justify-center items-center flex flex-col gap-4 pb-4">
          <div className="sm:hidden">
            <img src="src/assets/Img/404-pic.png" alt="Boss 404" className="w-full max-h-[90vh] object-cover object-[50%_10%]"/>
          </div>
          
          <div className="flex flex-col gap-4 px-6 sm:w-[50%]">
            <div>
              <h2 className="text-3xl sm:text-6xl">404</h2>
              <p className="text-blue-500 border-b-2 border-b-blue-500 sm:text-3xl ">“Le Briseur de Réalité”</p>
            </div>
            <div className="flex flex-col font-normal gap-4">
              <p>
                Un monstre vivant dans le néant, en attente d’aventuriers égarés, la fin de tous ceux qui s’éloigne du droit chemin
              </p>
              <a href="/" className="self-center bg-blue-500 inline border rounded-full py-2 px-8">S'enfuir</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
