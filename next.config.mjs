import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { networkInterfaces } from "node:os";

// One logo file (public/logo.png) feeds the header, the start page and the browser tab icon.
// Its content hash goes into every link to it, so browsers fetch the new image after you replace it.
const logoVersion = existsSync("public/logo.png") ? createHash("md5").update(readFileSync("public/logo.png")).digest("hex").slice(0, 8) : "0";

// `npm run dev` blocks its own scripts when opened by an address other than localhost,
// which leaves pages stuck on "Loading". Allow this computer's own addresses.
const ownAddresses = Object.values(networkInterfaces()).flat().map((i) => i.address);

/** Static export: the whole site is plain files, so it can be hosted for free. */
const nextConfig = { output: "export", trailingSlash: true, devIndicators: false, allowedDevOrigins: ["127.0.0.1", ...ownAddresses], env: { NEXT_PUBLIC_LOGO_V: logoVersion } };
export default nextConfig;
