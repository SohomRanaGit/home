import type { Route } from "./+types/home";
// import { Welcome } from "../welcome/welcome";
import App from "../components/App";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "World of Sohom" },
    { name: "An app by Sohom Rana", content: "Welcome to world of Sohom Rana!" },
  ];
}

export default function Home() {
  return <App />;
}
