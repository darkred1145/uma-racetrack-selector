const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { extname, join, normalize } = require("node:path");

const root = process.cwd();
const port = Number(process.env.PORT) || 8817;
const types = {
	".css": "text/css",
	".gif": "image/gif",
	".html": "text/html",
	".js": "text/javascript",
	".mp3": "audio/mpeg",
	".png": "image/png",
};

createServer(async (req, res) => {
	const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
	const filePath = normalize(
		join(root, urlPath === "/" ? "index.html" : urlPath),
	);
	if (!filePath.startsWith(root)) {
		res.writeHead(403).end();
		return;
	}
	try {
		const body = await readFile(filePath);
		res.writeHead(200, {
			"content-type": types[extname(filePath)] || "application/octet-stream",
		});
		res.end(body);
	} catch {
		res.writeHead(404).end();
	}
}).listen(port, "127.0.0.1");
