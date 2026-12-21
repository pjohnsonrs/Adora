Adora

index.html   page structure
styles.css   colors, layout, themes
app.js       job data, filters, applications, resumes, alerts
images/      logo files

To run: unzip, keep the files together, and open index.html in a browser.
To host: upload the whole folder to any static web host (HTTPS is needed for microphone recording).
No build step or packages are required.

Before real use:
- Job listings are sample data in app.js (JOBS).
- Company links are placeholders unless a job has a url.
- To deliver applications and resumes, set APPLY_URL at the top of app.js to a server or form service
  that accepts multipart POSTs (with file uploads) and allows requests from your site.
