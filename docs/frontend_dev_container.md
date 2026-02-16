# Frontend dev container

- Build once (installs npm deps inside the image): `docker compose build frontend`
- Run with hot reload: `docker compose up frontend`
  - Serves Vite on http://localhost:5173 with `CHOKIDAR_USEPOLLING` enabled for mounted files.
  - Code + config live under `frontend/`; replace `src/` contents with the v0-generated UI to see changes instantly.
- Node modules are stored in a named volume (`frontend-node-modules`) to avoid host/OS mismatches.
- To install or add packages in the container: `docker compose run --rm frontend npm install <pkg>`.
