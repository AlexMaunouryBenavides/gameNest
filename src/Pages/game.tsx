// import { useState, useEffect } from "react";
import Header from "../Components/Header";
// import Fetch from "../Components/Fetch";


export default function Game() {
    return (
    <>
        <Header />
        <main className="bg-[#081318] text-white font-michroma">
            <div className="bg-[url()] flex justify-center items-center h-[50vh] md:h-[75vh]">
                <h2 className="hidden md:block text-3xl md:text-5xl border-white border-b pb-2">
                    {game.name}
                </h2>
            </div>

            <div className="px-4 py-8">

                <div className="md:flex md:justify-between">
                    <div className="flex flex-col gap-4 mb-8 md:w-[45%] md:mb-0">
                        <h2 className="md:hidden text-3xl md:text-5xl border-white border-b pb-2">
                            {game.name}
                        </h2>
                        <p className="text-xl md:text-2xl">
                            <span>{game.metacritic}</span>/100 Meta Critic
                        </p>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis provident nulla similique fuga rem explicabo commodi natus. Facilis quia incidunt quaerat quod mollitia. Ipsum odit maiores recusandae quos ducimus expedita!
                        </p>
                    </div>

                    <div className="md:w-[45%]">
                    <section className="flex flex-wrap gap-2 border-white border-t border-b py-8">
                        <h3>Genre :</h3>
                        <p>genre 1</p>
                        <p>genre 2</p>
                        <p>genre 3</p>
                        <p>genre 4</p>
                    </section>
                    
                    <section className="flex flex-wrap gap-2 border-white border-b py-8">
                        <div>Plateforme 1</div>
                        <div>Plateforme 2</div>
                        <div>Plateforme 3</div>
                        <div>Plateforme 4</div>
                    </section>

                    <section className="flex flex-col gap-1 border-white border-b py-8">
                        <h3>Requirements</h3>
                        <p>Item 1</p>
                        <p>Item 2</p>
                        <p>Item 3</p>
                        <p>Item 4</p>
                    </section>
                    </div>
                </div>

            </div>
        </main>
    </>
    );
}