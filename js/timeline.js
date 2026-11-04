// biome-ignore-all lint/correctness/noUnusedVariables: cross-file globals via <script> tags
// Course data mirrors gametora.com/data/umamusume/racetracks.*.json
const _courseById = {};
(function buildCourseIndex() {
	if (typeof TRACK_DATA === "undefined") return;
	for (const t of TRACK_DATA) {
		for (const c of t.courses || []) _courseById[c.id] = c;
	}
})();

function courseIdFromImg(img) {
	if (!img) return null;
	const m = String(img).match(/\/(\d+)\.png(?:\?|$)/);
	return m ? Number(m[1]) : null;
}

function renderTimeline(container, course) {
	if (!container || !course) return;
	const L = course.length;
	const pct = (v) => `${((v / L) * 100).toFixed(3)}%`;
	const phaseNames = ["Opening leg", "Middle leg", "Final leg", "Last spurt"];
	const phaseColors = ["#22a06b", "#e8c832", "#d84a6e", "#b84a8a"];
	const cornerColors = ["#a8d8f0", "#f0c8a8", "#f0a8a8", "#e0f0a8"];

	container.textContent = "";
	const wrap = document.createElement("div");
	wrap.className = "track-timeline";
	wrap.setAttribute("role", "img");
	wrap.setAttribute(
		"aria-label",
		`Track segments for ${L}m: ${course.corners?.length || 0} corners, ${course.straights?.length || 0} straights`,
	);

	const elev = document.createElement("div");
	elev.className = "tl-elev";
	const elevSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	elevSvg.setAttribute("viewBox", "0 0 1000 40");
	elevSvg.setAttribute("preserveAspectRatio", "none");
	elevSvg.classList.add("tl-elev-svg");

	// elevation in metres along the course
	const samples = [{ m: 0, e: 0 }];
	let elevM = 0;
	for (const s of [...(course.slopes || [])].sort(
		(a, b) => a.start - b.start,
	)) {
		if (s.start > samples[samples.length - 1].m) {
			samples.push({ m: s.start, e: elevM });
		}
		elevM += (s.slope / 10000) * (s.end - s.start);
		samples.push({ m: s.end, e: elevM });
	}
	if (samples[samples.length - 1].m < L) samples.push({ m: L, e: elevM });

	const es = samples.map((p) => p.e);
	const eMin = Math.min(...es);
	const eMax = Math.max(...es);
	const span = eMax - eMin;

	const TOP = 6;
	const BOTTOM = 34;
	let pts;
	if (span < 0.5) {
		pts = ["0 20", "1000 20", "1000 40", "0 40"];
	} else {
		const yAt = (e) => BOTTOM - ((e - eMin) / span) * (BOTTOM - TOP);
		const line = samples.map(
			(p) => `${((p.m / L) * 1000).toFixed(2)} ${yAt(p.e).toFixed(2)}`,
		);
		pts = [...line, "1000 40", "0 40"];
	}

	const poly = document.createElementNS(
		"http://www.w3.org/2000/svg",
		"polygon",
	);
	poly.setAttribute("points", pts.join(" "));
	poly.setAttribute("fill", "rgba(184, 224, 90, 0.55)");
	poly.setAttribute("stroke", "#b8e05a");
	poly.setAttribute("stroke-width", "1.5");
	poly.setAttribute("vector-effect", "non-scaling-stroke");
	elevSvg.appendChild(poly);
	elev.appendChild(elevSvg);
	wrap.appendChild(elev);

	const slopeRow = document.createElement("div");
	slopeRow.className = "tl-row tl-slopes";
	for (const s of course.slopes || []) {
		const b = document.createElement("div");
		b.style.left = pct(s.start);
		b.style.width = pct(s.end - s.start);
		b.className = s.slope > 0 ? "tl-seg slope-up" : "tl-seg slope-down";
		b.title = `${s.start}m-${s.end}m ${s.slope > 0 ? "Uphill" : "Downhill"} ${s.slope / 10000}%`;
		b.textContent = `${s.slope > 0 ? "↗" : "↘"}`;
		slopeRow.appendChild(b);
	}
	const marks = new Set();
	for (const s of course.slopes || []) {
		marks.add(s.start);
		marks.add(s.end);
	}
	for (const m of [...marks].sort((a, b) => a - b)) {
		const lab = document.createElement("span");
		lab.className = "tl-mark";
		lab.style.left = pct(m);
		lab.textContent = `${m}m`;
		slopeRow.appendChild(lab);
	}
	if (!(course.slopes || []).length) {
		const empty = document.createElement("div");
		empty.className = "tl-seg slope-none";
		empty.style.left = "0";
		empty.style.width = "100%";
		empty.textContent = "Flat";
		slopeRow.appendChild(empty);
	}
	wrap.appendChild(slopeRow);

	const scRow = document.createElement("div");
	scRow.className = "tl-row";
	for (const s of course.straights || []) {
		const b = document.createElement("div");
		b.style.left = pct(s.start);
		b.style.width = pct(s.end - s.start);
		b.className = "tl-seg seg-straight";
		b.title = `Straight ${s.start}m-${s.end}m`;
		b.textContent = "Straight →";
		scRow.appendChild(b);
	}
	for (const c of course.corners || []) {
		const b = document.createElement("div");
		b.style.left = pct(c.start);
		b.style.width = pct(c.end - c.start);
		b.className = "tl-seg seg-corner";
		b.style.background = cornerColors[(c.number + 2) % cornerColors.length];
		b.title = `Corner ${c.number} ${c.start}m-${c.end}m`;
		b.textContent = `Corner ${c.number}`;
		scRow.appendChild(b);
	}
	wrap.appendChild(scRow);

	const phRow = document.createElement("div");
	phRow.className = "tl-row tl-phases";
	for (const p of course.phases || []) {
		const b = document.createElement("div");
		b.style.left = pct(p.start);
		b.style.width = pct(p.end - p.start);
		b.className = "tl-seg seg-phase";
		b.style.background = phaseColors[p.id % phaseColors.length];
		b.title = `${phaseNames[p.id]} ${p.start}m-${p.end}m`;
		b.textContent = phaseNames[p.id];
		phRow.appendChild(b);
	}
	wrap.appendChild(phRow);

	const ruler = document.createElement("div");
	ruler.className = "tl-ruler";
	const tickStep = L <= 1200 ? 50 : 100;
	const ticks = Math.floor(L / tickStep);
	const maxTicks = 24;
	for (let i = 1; i <= Math.min(ticks, maxTicks); i++) {
		const t = document.createElement("span");
		t.style.left = pct(i * tickStep);
		t.textContent = i;
		ruler.appendChild(t);
	}
	wrap.appendChild(ruler);

	// Gametora encodes thresholds as 1 Speed, 2 Stamina, 3 Power, 4 Guts, 5 Wit
	const statNames = {
		1: "Speed",
		2: "Stamina",
		3: "Power",
		4: "Guts",
		5: "Wit",
	};
	const statLabel = (course.statThresholds || [])
		.map((id) => statNames[id] || id)
		.join(", ");
	const lg = document.createElement("div");
	lg.className = "tl-legend";
	lg.textContent = `Stat thresholds: ${statLabel || "None"}`;
	wrap.appendChild(lg);

	container.appendChild(wrap);
}
