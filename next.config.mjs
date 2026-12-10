const pages = process.env.GITHUB_ACTIONS === "true";
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Avoid stale HMR overlays when opening the site via 127.0.0.1 instead of localhost
  allowedDevOrigins: ["127.0.0.1"],
  basePath: pages ? "/EvolveIR-2027" : "",
  assetPrefix: pages ? "/EvolveIR-2027/" : "",
  env: { NEXT_PUBLIC_BASE_PATH: pages ? "/EvolveIR-2027" : "" }
};
