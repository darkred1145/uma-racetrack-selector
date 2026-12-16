# Uma Musume Track Selector

![GitHub last commit](https://img.shields.io/github/last-commit/darkred1145/uma-racetrack-selector)
![GitHub Pages](https://img.shields.io/github/deployments/darkred1145/uma-racetrack-selector/github-pages?label=deploy)

A fan tool to randomize racetracks and conditions. Roll a random track from JRA and NAR races with seasonal weather.

![Track selector preview](social-preview.png)

## Features

- Random roll filtered by surface, distance, direction, and capacity
- Manual search with autocomplete
- Three weather modes: Normal (random), Favored (good bias), Madness (bad bias)
- Course timeline for every track: corners, straights, slopes, and race phases
- 7 themes plus 2 unlockable via easter eggs
- Sound effects for fanfare and ticks
- All JRA turf/dirt + NAR dirt tracks (Oi, Kawasaki, Funabashi, Morioka)
- Toggle upcoming racetracks on or off
- Shareable state: filters, theme, and weather mode live in the URL
- Confetti on every roll

## Usage

Open `index.html` in a browser, or serve locally:

```sh
npx serve .
```

## Development

```sh
npm install
npm run lint
npm run lint:fix
```

## Easter Eggs

Two hidden themes are buried in here. Keyboard only, and we're not telling you the words.

## Credits

- **Made by:** [@darkred1145](https://github.com/darkred1145)
- **Embed Art:** [新米(ｱｯﾃﾝﾎﾞﾛｰP)](https://www.pixiv.net/en/users/312420)
- **Data Source:** GameTora / Cygames
