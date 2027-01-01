# Careers frontend

Run python -m http.server 8059 --bind 127.0.0.1 at the repository root. Open http://127.0.0.1:8059/careers.html and http://127.0.0.1:8059/admin/.

## Publishing

Deploy careers.html, openings.json and the shared assets, components, CSS and JS from the site root. Serve JSON with revalidation. The checked-in empty array means no published roles. Each entry needs nonempty title, team, location, responsibilities, requirements, mode (Remote, Hybrid or On-site) and url (approved HTTPS application page). Review every entry and destination before deploying. No applications are collected here.

## Local editorial workflow

Keep admin/, careers-admin.html, js/admin.js and test files out of public deployments. Use localhost or HTTPS. Choose a unique local username and password on first use. This browser lock is a convenience only. Anyone with browser storage access can bypass it and read drafts. No backend or shared accounts exist.

Drafts use arvin.careers.drafts.v2. Existing non-sample records from arvin.careers.v1 are used until the first save. The old key is untouched. Back up drafts before clearing browser data. Save each edit before exporting. Export downloads a complete replacement file, including an empty list if approved. Compare it with the current openings.json, reconcile any other published roles, then deploy the reviewed file. The public page never reads drafts.

## Checks

Run node careers-test.cjs with playwright-core and Chromium installed. PW can point to the package folder. Tests use isolated browser storage and intercept listings without modifying the public file.
