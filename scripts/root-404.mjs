// The static export writes Next's plain 404 at out/404.html. Replace it with the
// branded Spanish one so a missing path outside /en or /es gets the brand too.
import { copyFileSync, existsSync } from "node:fs";

const branded = "out/es/404.html";
if (!existsSync(branded)) throw new Error(`${branded} is missing: the branded 404 did not build`);
copyFileSync(branded, "out/404.html");
console.log("out/404.html ← out/es/404.html");
