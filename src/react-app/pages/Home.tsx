import { useEffect, useRef } from "react";

export function Home() {
	const scene = useRef<HTMLElement>(null);
	useEffect(() => {
		const element = scene.current;
		if (!element) return;
		let frame = 0;
		const render = () => {
			const progress = Math.max(0, Math.min(1, -element.getBoundingClientRect().top / Math.max(1, element.offsetHeight - window.innerHeight)));
			element.style.setProperty("--mask-scale", String(Math.exp((1 - progress) * 4)));
			element.style.setProperty("--mask-alpha", String(Math.min(1, progress * 4)));
			element.style.setProperty("--copy-alpha", String(Math.max(0, 1 - progress * 3)));
			frame = 0;
		};
		const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
		render();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
	}, []);
	return <><section className="scene" ref={scene}><div className="hero">
		<div className="hero-copy"><h1>Porque para avanzar,<br />necesitás la compañía correcta.</h1><a className="primary" href="/cursos">Ver cursos <span aria-hidden="true">↗</span></a></div>
		<svg className="wordmask" width="100%" height="100%" aria-hidden="true"><defs><mask id="word"><rect width="100%" height="100%" fill="white"/><text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="black">INNOVARTEC</text></mask></defs><rect width="100%" height="100%" fill="#151612" mask="url(#word)"/></svg>
	</div></section><section className="page"><h2>Capacitación técnica</h2><a href="/cursos">Explorar el catálogo →</a></section></>;
}
