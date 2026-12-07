import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import apiV1 from "./routes/v1";

const app = new Hono<{ Bindings: Env }>();

app.use("*", secureHeaders());
app.use("*", async (c, next) => {
	const started = Date.now();
	await next();
	console.info(JSON.stringify({
		method: c.req.method,
		status: c.res.status,
		durationMs: Date.now() - started,
	}));
});

app.route("/api/v1", apiV1);

app.get("/api/", (c) => c.json({ name: "Cloudflare" }));

app.notFound((c) => c.json({
	success: false,
	error: { code: "RESOURCE_NOT_FOUND", message: "The requested resource was not found" },
}, 404));

app.onError((err, c) => {
	console.error("Worker request failed", err.name);
	return c.json({
		success: false,
		error: { code: "INTERNAL_SERVER_ERROR", message: "An unexpected error occurred" },
	}, 500);
});

export default app;
