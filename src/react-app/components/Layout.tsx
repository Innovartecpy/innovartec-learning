import type { ReactNode } from "react";

export function Layout({ children }: { children: ReactNode }) {
	return <><a className="skip" href="#contenido">Saltar al contenido</a>
		<header><a className="brand" href="/">INNOVARTEC <small>Learning</small></a>
			<nav aria-label="Principal"><a href="/cursos">Cursos</a></nav></header>
		<main id="contenido">{children}</main>
		<footer><span>GRUPO INNOVARTEC E.A.S.</span><a href="/estado">Estado del sistema</a></footer></>;
}
