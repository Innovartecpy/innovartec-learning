import { Hono } from "hono";
import health from "../modules/health/health.routes";

const apiV1 = new Hono();
apiV1.route("/health", health);

export default apiV1;
