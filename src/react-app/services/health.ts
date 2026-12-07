export async function fetchHealth(signal: AbortSignal): Promise<string> {
	const response = await fetch("/api/v1/health", { signal, cache: "no-store" });
	if (!response.ok) throw new Error("Health request failed");
	const body = await response.json();
	if (body.success !== true || body.data?.status !== "operational" || !Number.isFinite(Date.parse(body.data.timestamp))) throw new Error("Invalid health response");
	return body.data.timestamp;
}
