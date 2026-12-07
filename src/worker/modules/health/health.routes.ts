import { Hono } from "hono";

const health = new Hono();

health.get("/", (c) => {
	c.header("Cache-Control", "no-store");
	return c.json({
		success: true,
		data: {
			application: "Innovartec Learning",
			status: "operational",
			apiVersion: "v1",
			timestamp: new Date().toISOString(),
		},
	});
});

export default health;
