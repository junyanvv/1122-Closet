## Root Cause
- The preview URL you opened (`http://localhost:5174`) points to a port that is no longer serving your app.
- The dev server currently runs on a different port (`http://localhost:5173`). Vite can switch ports when restarting depending on availability, so earlier it served on 5174, and after restart it returned to 5173.
- When nothing is listening on 5174, the preview proxy/browser returns a generic "Service Unavailable" (503), causing the page not to load.

## Evidence
- Recent dev server logs show the Local URL as `http://localhost:5173/` with active HMR updates.
- The prior session showed `Port 5173 is in use, trying another one... Local: http://localhost:5174/`. After restart, 5173 became available and Vite bound to 5173 again.

## Plan to Resolve
### Immediate Fix
- Use `http://localhost:5173/` (current active dev server) to load the app.

### Make the Port Stable (Optional, recommended)
- Pin the dev server to a single port to avoid confusion:
  - Update `vite.config.ts` with `server.port = 5174` and `server.strictPort = true` to enforce 5174.
  - Alternatively, start the dev server with CLI flags: `vite --port 5174 --strictPort`.
- Update any bookmarks or links to the chosen port.

### Production Preview (Optional)
- If you want a stable preview independent of dev HMR, run `npm run preview` and use the reported port (usually `http://localhost:4173`).

### Acceptance Criteria
- Opening the specified URL consistently loads the app without "Service Unavailable".
- The dev server always binds to the chosen port, avoiding port drift across restarts.

Confirm and I will implement the stable port configuration (or switch the app to always serve on 5174) and verify the preview end-to-end.