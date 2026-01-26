import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Route, Routes } from "react-router"
import "./index.css"

import Game from "./Pages/Game.tsx"
import Home from "./Home.tsx"
import Redirect from "./Pages/Redirect.tsx"

createRoot(document.getElementById("root")!).render(
   <StrictMode>
      <BrowserRouter>
         <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game" element={<Game />} />
            <Route path="*" element={<Redirect />} />
         </Routes>
      </BrowserRouter>
   </StrictMode>,
)
