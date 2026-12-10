/**
 * Passenger entry point for cPanel ("Setup Node.js App" / Application Manager).
 *
 * Phusion Passenger starts this file and expects the app to listen on the
 * port given in process.env.PORT. It is not used for `next dev` or Vercel.
 */
/* eslint-disable @typescript-eslint/no-require-imports */
const http = require("node:http");
const next = require("next");

const raw = process.env.PORT || "3000";
// Passenger passes a numeric port; Node treats string numbers as socket paths.
const target = /^\d+$/.test(String(raw)) ? Number(raw) : raw;

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    http
      .createServer((req, res) => handle(req, res))
      .listen(target, () => {
        console.log(`JOLA School listening on ${target} (${process.env.NODE_ENV || "production"})`);
      });
  })
  .catch((error) => {
    console.error("Failed to start JOLA School:", error);
    process.exit(1);
  });
