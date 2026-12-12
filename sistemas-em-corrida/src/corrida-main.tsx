import { createRoot } from "react-dom/client";
import { App } from "@/components/organismo/app";
import "./styles.css";

createRoot(document.getElementById("corrida-root")!).render(<App />);
