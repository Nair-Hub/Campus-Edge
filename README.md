# CampusEdge

CampusEdge is a full-stack placement preparation platform for practicing Data Structures and Algorithms (DSA) with real multi-language code execution alongside Aptitude and Logical Reasoning quizzes, daily goal tracking, and performance analytics.

## Why I Built It

Campus placement preparation usually splits across multiple sites: one for coding problems, another for quantitative aptitude and reasoning, and a spreadsheet to stay consistent. I built CampusEdge to combine daily DSA practice, verified aptitude/reasoning problems, and an honest streak system in one self-hosted application with real stdin/stdout execution and transparent metrics.

## Screenshots

- Dashboard (daily targets, 14-day IST streak history, recommended practice queue, question bank)
- DSA Workspace (problem statement, sample tests, CodeMirror 6 editor with language switcher, per-test execution results)
- Aptitude & Reasoning (multiple-choice questions with step-by-step mathematical explanations)
- Analytics (sub-topic accuracy bars and target company readiness breakdown)

## Tech Stack

- **Backend**: Node.js (`http.createServer`, `child_process.spawn`, `crypto`, `node:test`)
- **Database**: PostgreSQL (`pg`) with startup SQL migrations (`backend/schema.sql`) and idempotent seeding (`backend/seed.js`)
- **Frontend**: React 18, Vite, CodeMirror 6, `lucide-react`, CSS variables (light and dark themes, Inter and JetBrains Mono)
- **Code Execution Runtimes**: Python 3, Node.js, OpenJDK 17 (`javac`/`java`), GCC (`gcc`), G++ (`g++`)
- **Deployment**: Single Docker container (`Dockerfile`, `render.yaml`)

## Architecture

```
placement-prep-platform/
├── backend/
│   ├── server.js            # HTTP server, auth guard, static SPA serving, /healthz
│   ├── router.js            # Minimal method/path router with :param matching
│   ├── config.js            # Environment variable validation and .env loader
│   ├── db.js                # PostgreSQL Pool and schema.sql startup migration
│   ├── seed.js              # Idempotent database seeder
│   ├── schema.sql           # PostgreSQL tables and indices
│   ├── auth.js              # Password verification and HMAC-signed HttpOnly cookies
│   ├── rateLimit.js         # In-memory per-IP rate limiter for submissions
│   ├── runner.js            # Multi-language stdin/stdout runner via spawn
│   ├── streak.js            # IST (Asia/Kolkata) date and streak evaluation
│   ├── recommendations.js   # Weakest-subtopic and target-company rule engine
│   ├── static.js            # Serves frontend/dist in production
│   ├── problems/            # 16 DSA problems, reference solutions, 30 aptitude Qs
│   ├── routes/              # auth, user, dashboard, goals, questions handlers
│   ├── scripts/             # validateProblems.js (Python & Java reference checks)
│   └── tests/               # node:test suites (streak, runner, recommendations, API)
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css        # Flat minimal light/dark CSS variables
│   │   ├── services/api.js  # Relative /api client
│   │   └── components/      # Navbar, StreakCard, Recommendations, DsaEditor,
│   │                        # CodeEditor (CodeMirror 6), AptitudeQuiz, GoalModal, AnalyticsView
│   └── vite.config.js       # Proxies /api and /healthz to backend in dev
├── Dockerfile
├── render.yaml
└── .env.example
```

In development, Vite serves the React app on port 3000 and proxies `/api` and `/healthz` to the Node server on port 5000. In production, the Node server serves the built `frontend/dist` bundle and `/api` from one origin, so no CORS headers are required.

## How Code Execution Works and Its Limits

When a user submits DSA code (`POST /api/questions/solve`):
1. The runner creates a unique temporary directory under `os.tmpdir()`.
2. The submitted source file is written (`main.py`, `main.js`, `Main.java`, `main.cpp`, or `main.c`) and compiled if required (`javac`, `g++`, or `gcc`).
3. Every test case is piped through `stdin` using `child_process.spawn` with an explicit argument array (no shell interpolation).
4. `stdout` is normalized (CRLF to LF, trailing whitespace trimmed) and compared to the expected output.
5. The temporary directory is always removed in a `finally` block.

Execution limits enforced per submission:
- **Time limit**: 5 seconds per test case (15 seconds for compilation); on timeout, the process tree is terminated (`SIGKILL` / `taskkill`).
- **Output cap**: 64 KB maximum combined stdout/stderr per test run.
- **Memory limit**: `prlimit --as=268435456` (256 MB virtual address space) on Linux for Python/C/C++, `--max-old-space-size=256` for Node.js, and `-Xmx256m` for Java.
- **Abuse protection**: Single-user authentication cookie on all `/api/*` endpoints and an in-memory rate limit (20 submissions/minute per IP).

## How Streak and Readiness Are Calculated

- **Timezone**: All daily goals and streak rollovers use the `Asia/Kolkata` (IST) calendar date (`YYYY-MM-DD`).
- **Daily Goal Completion**: `is_completed` becomes true only when `completed_dsa_count >= target_dsa_count` AND `completed_aptitude_count >= target_aptitude_count` for the current IST date. Solving the same question multiple times on the same day does not double-count daily progress.
- **Streak Increment & Reset**: Completing both targets increments `current_streak` only if `last_completed_date` was yesterday (IST); otherwise the streak restarts at `1`. If a day is missed, `current_streak` resets to `0`.
- **Company Readiness %**: Computed dynamically for each target company as:
  `round((solved questions tagged with company / total questions tagged with company) * 100)`
- **Recommendations ("Recommended for you")**: Ranks sub-topics by lowest submission accuracy first (`correct / attempts < 100%`) to surface unsolved questions in weak areas, then fills remaining slots with unsolved questions matching the user's `target_companies`.

## Local Setup

### Prerequisites
- Node.js 20+
- PostgreSQL 14+ (local or hosted)
- Runtimes for languages you want to execute locally: Python 3, JDK 17 (`javac`/`java`), `gcc`, `g++`

### Steps

1. Install dependencies:
   ```bash
   npm --prefix backend install
   npm --prefix frontend install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your PostgreSQL `DATABASE_URL`, a strong `APP_PASSWORD`, and a `SESSION_SECRET` (at least 16 characters).

3. Run migrations and seed the database (also runs automatically on server start):
   ```bash
   npm run seed
   ```

4. Start development servers:
   ```bash
   # Terminal 1: API server on http://localhost:5000
   npm start

   # Terminal 2: Vite dev server on http://localhost:3000
   npm run frontend
   ```

5. Run tests and problem validation:
   ```bash
   npm test
   npm run validate:problems
   ```

### Windows Runtime Overrides (Optional)
If `python` or `javac` are not on your default `PATH` (for example, Anaconda Python or a specific JDK folder), you can set `PYTHON_BIN`, `JAVA_HOME`, `GPP_BIN`, or `GCC_BIN` in your environment.

## Deployment Steps (Render Free Tier)

1. Push this repository to GitHub.
2. Create a free PostgreSQL database on Render and copy its Internal Database URL.
3. In Render, create a new Blueprint or Web Service from the repo (using `render.yaml` and `Dockerfile`).
4. Set the required environment variables in the Render dashboard:
   - `DATABASE_URL`: your Render Postgres connection string
   - `APP_PASSWORD`: password used to sign in to the app
   - `SESSION_SECRET`: random 32+ character string for HMAC cookie signing
5. Render builds the Docker image (installing Python 3, OpenJDK 17, GCC, G++, building `frontend/dist`, and starting `node backend/server.js`), and polls `/healthz`.

## Design Decisions

- **Express + SQLite -> Native `http` + JSON -> PostgreSQL**: I initially listed Express, CORS, and SQLite in `package.json`, hit native `sqlite3` / `node-gyp` build issues on Windows, and moved to Node's built-in `http` module with a JSON file for rapid prototyping. Before deploying to a free host like Render—where container disks are ephemeral and reset on every redeploy—I replaced the JSON file with PostgreSQL (`pg`) and startup SQL migrations (`schema.sql`). Keeping the native `http` server with a small custom router avoided unnecessary framework overhead and removed CORS entirely by serving the Vite build from the same server.
- **Stdin/Stdout Judge vs Function Harnesses**: Switching every DSA problem to stdin/stdout means one uniform runner works identically across Python, JavaScript, Java, C++, and C without fragile per-language AST wrapping.
- **Single-User Cookie Auth**: Because the server executes arbitrary user-submitted code, leaving `/api/questions/solve` open on a public URL is unsafe. A lightweight password login with an HMAC-SHA256 signed `HttpOnly` `SameSite=Lax` cookie protects all `/api` endpoints without adding a full user registration system.

## Known Limitations

- **OS-Level Sandboxing**: Code execution uses temp directories, timeouts, output caps, process-tree termination, and `prlimit` (on Linux) rather than isolated microVMs or seccomp-bpf containers. It relies on single-user password auth and rate limiting to prevent public abuse.
- **C/C++ Local Availability**: On hosts without `gcc`/`g++` installed (such as a bare Windows setup without MinGW), C and C++ submissions return a clear missing-compiler error; all 5 languages are installed inside the Docker image.
- **Single-User Model**: The platform currently supports one workspace account authenticated via `APP_PASSWORD` rather than multi-tenant user accounts.
- **In-Memory Rate Limiter**: Rate-limit counters reset on server restart and apply per server instance.
