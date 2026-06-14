# Tic-Tac-Toe

A classic Tic-Tac-Toe game built with plain HTML, CSS, and JavaScript (no frameworks or build tools required).

## Demo

Open `index.html` in any modern browser, or enable GitHub Pages on this repo to play it live.

## Features

- Two game modes: Player vs Player, and Player vs CPU
- Unbeatable CPU opponent powered by the minimax algorithm
- Score tracking (X wins, O wins, draws)
- Win highlighting on the winning line
- Clean, responsive dark-theme UI

## How to Play

1. Choose a mode: **Player vs Player** or **Player vs CPU**.
2. Click a cell to place your mark (X goes first).
3. Get three in a row — horizontally, vertically, or diagonally — to win.
4. Click **Reset Board** to play again (scores persist until you switch modes).

## Project Structure

```
tic-tac-toe/
├── index.html   # Page structure and layout
├── style.css    # Styling and responsive layout
├── script.js    # Game logic (rendering, win detection, CPU AI)
└── README.md
```

## Running Locally

No dependencies or build step needed:

```bash
git clone <your-repo-url>
cd tic-tac-toe
# open index.html in your browser
```

Or serve it with any static server, e.g.:

```bash
npx serve .
```

## Deploying with GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Set the source branch to `main` and folder to `/ (root)`.
4. Your game will be live at `https://<username>.github.io/<repo-name>/`.

## License

MIT
