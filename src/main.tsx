import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./components/App/App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

window.addEventListener("load", async () => {
  await document.fonts.ready;

  const preloader = document.getElementById("loader");

  if (preloader) {
    preloader.classList.add("hidden");

    setTimeout(() => {
      preloader.remove();

      document.documentElement.classList.remove("loading");
      document.body.classList.remove("loading");
    }, 2000);
  }
});
