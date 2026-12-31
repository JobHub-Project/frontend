# JobHub Frontend

JobHub's responsive, bilingual English/Khmer web interface. It uses HTML, CSS, vanilla JavaScript, Bootstrap 5.3.3 on the legacy Bootstrap pages, and the existing Tailwind CDN styling on the newer dashboard pages.

## Run locally

1. Start PostgreSQL and the backend using the setup instructions in the [backend repository README](https://github.com/JobHub-Project/backend#readme).
2. Confirm the backend responds at `http://localhost:5000/api/health`.
3. From this directory, serve the static files from a local web server. For example:

   ```powershell
   python -m http.server 5500
   ```

4. Open `http://localhost:5500/`.

Local development uses `http://localhost:5000/api`. In production, frontend requests use the same-origin `/api` path, so configure the web server to reverse-proxy `/api` to the backend. Set the backend `CORS_ORIGINS` to the deployed frontend origin. The `/api/` proxy must allow request bodies up to at least 6 MB so optional 5 MB registration files can reach the API.

## Main pages

- Public home, company listing/details, job search/details.
- Student registration/login, dashboard, profile, saved jobs, application history and career tools.
- Employer registration/login, company profile, job management, applicant review, interviews and analytics.
- Admin dashboard, user/company/job moderation and job reports.

The frontend keeps public sample job/company previews clearly labeled. Authenticated workflows use backend API data; backend/network failures display errors instead of saving fake applications, jobs, messages, or reports in the browser. Subscription cards are informational only and do not activate a plan.

## Language and checks

The language control preserves the selected English/Khmer language in the browser. JavaScript files are plain scripts except `js/firebase-config.example.js`, which is an ES module example and contains no deployment credentials.

There is no frontend package manifest or automated browser test suite currently. To syntax-check classic scripts, parse each file with Node.js; parse `firebase-config.example.js` in module mode. Use the backend tests for API behavior and test complete browser workflows against a configured PostgreSQL database before deployment.
