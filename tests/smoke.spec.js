const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
	// skip the first-visit jumpscare so tests stay deterministic
	await page.addInitScript(() => {
		localStorage.setItem("uma_has_visited", "true");
	});
});

test("rolls a track and renders its badges", async ({ page }) => {
	await page.goto("/");
	await page.locator("#rollBtn").click();
	await expect(page.locator("#rollBtn")).toBeEnabled({ timeout: 15000 });
	await expect(page.locator("#resultTitle")).not.toHaveText("READY");
	await expect(page.locator("#resultMeta .badge")).toHaveCount(5);
	await expect(page.locator("#imgTarget img")).toHaveCount(1);
});

test("shows a hint when filters match nothing", async ({ page }) => {
	await page.goto("/");
	for (const chip of await page.locator("#terrainFilter .chip").all()) {
		await chip.click();
	}
	await page.locator("#rollBtn").click();
	await expect(page.locator("#resultTitle")).toHaveText("NO MATCHES");
	await expect(page.locator("#resultMeta")).toContainText("Loosen a filter");
});

test("manual search finds a track", async ({ page }) => {
	await page.goto("/");
	await page.locator("#trackSearch").fill("Tokyo Turf 2400m");
	await page.locator("#manualSelectBtn").click();
	await expect(page.locator("#resultTitle")).toContainText("Tokyo Turf 2400m");
});

test("unknown search shows error toast", async ({ page }) => {
	await page.goto("/");
	await page.locator("#trackSearch").fill("No Such Track 999m");
	await page.locator("#manualSelectBtn").click();
	await expect(page.locator("#toast")).toContainText("Track not found");
	await expect(page.locator("#toast")).toHaveClass(/show/);
});

test("mute button swaps icon state", async ({ page }) => {
	await page.goto("/");
	const mute = page.locator("#muteBtn");
	await expect(mute).not.toHaveClass(/muted/);
	await mute.click();
	await expect(mute).toHaveClass(/muted/);
	await expect(mute).toHaveAttribute("aria-label", "Unmute Sound");
});

test("chip toggles its checked state", async ({ page }) => {
	await page.goto("/");
	const chip = page.locator("#terrainFilter .chip").first();
	await expect(chip.locator("input")).toBeChecked();
	await chip.click();
	await expect(chip.locator("input")).not.toBeChecked();
});
