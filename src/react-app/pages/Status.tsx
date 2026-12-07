import { useEffect, useState } from "react";
import { fetchHealth } from "../services/health";

export function Status() {
	const [message, setMessage] = useState("Consultando el servicio…");
	const [attempt, setAttempt] = useState(0);
	useEffect(() => {
		const controller = new AbortController();
		fetchHealth(controller.signal).then(time => setMessage("API operativa · " + new Date(time).toLocaleString("es-PY"))).catch(() => {
			if (!controller.signal.aborted) setMessage("No se pudo consultar el estado de la API.");
		});
		return () => controller.abort();
	}, [attempt]);
	return <section className="page"><h1>Estado del sistema</h1><p role="status">{message}</p>
		<button onClick={() => {setMessage("Consultando el servicio…"); setAttempt(n => n + 1);}}>Volver a consultar</button></section>;
}
