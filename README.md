# Tough Crowd

A trivia game at a concert, with online versus rooms anyone can join by code or link.

Run it on your computer: `npm install`, then `npm start`, then open http://localhost:3000.

## Put it online with Render

1. Put this folder in a GitHub repository.
2. On render.com choose **New > Blueprint** and pick the repository. `render.yaml` does the rest.
3. Render gives you an address ending in `.onrender.com`.

Any host that runs Node and allows WebSockets works. Run a single copy: rooms live in that copy's memory.

## Artwork

`art-source/concert.py` builds and renders the 3D art in Blender. The site itself does not need it.
