import { networkInterfaces } from "node:os";

// `npm run dev` blocks its own scripts when opened by an address other than localhost,
// which leaves pages stuck on "Loading". Allow this computer's own addresses.
const ownAddresses = Object.values(networkInterfaces()).flat().map((i) => i.address);

/** Static export: the whole site is plain files, so it can be hosted for free. */
const nextConfig = { output: "export", trailingSlash: true, allowedDevOrigins: ["127.0.0.1", ...ownAddresses] ,devIndicators: false };
export default nextConfig;
