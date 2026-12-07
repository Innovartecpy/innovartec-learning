import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Status } from "./pages/Status";
import "./App.css";

export default function App() {
	const path = window.location.pathname.replace(/\/+$/, "") || "/";
	if (path === "/") return <Layout><Home /></Layout>;
	if (path === "/estado") return <Layout><Status /></Layout>;
	if (path === "/cursos") return <Layout><section className="page"><h1>Catálogo de cursos</h1><p>Todavía no hay cursos publicados.</p></section></Layout>;
	return <Layout><section className="page"><h1>Página no encontrada</h1><a href="/">Volver al inicio</a></section></Layout>;
}
