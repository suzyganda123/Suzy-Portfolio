import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource/poppins/400.css"
import "@fontsource/poppins/500.css"
import "@fontsource/poppins/600.css"
import "@fontsource/archivo-black/400.css"
import "@fontsource/anton/400.css"
import "@fontsource/abril-fatface/400.css"
import "@fontsource/permanent-marker/400.css"
import App from "./App"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
