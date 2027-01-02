const fs = require("fs");
const path = require("path");
const JavaScriptObfuscator = require("javascript-obfuscator");

const srcHtml = fs.readFileSync("index.html", "utf8");
fs.mkdirSync("build-www", { recursive: true });
if (fs.existsSync("assets")) {
  fs.cpSync("assets", path.join("build-www", "assets"), { recursive: true });
}

const outHtml = srcHtml.replace(
  /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi,
  (full, attrs, code) => {
    if (!code.trim()) return full;
    const isModule = /\btype\s*=\s*["']module["']/i.test(attrs);
    const res = JavaScriptObfuscator.obfuscate(code, {
      compact: true,
      controlFlowFlattening: false,
      stringArray: true,
      stringArrayEncoding: isModule ? [] : ["base64"],
      reservedNames: [
        "pawscapeFirebase",
        "openFirebaseLoginModal",
        "closeFirebaseLoginModal",
        "continueWithGoogleCloudSync",
        "syncFirebaseCloud",
        "Capacitor"
      ]
    });
    return `<script${attrs}>${res.getObfuscatedCode()}</script>`;
  }
);

fs.writeFileSync(path.join("build-www", "index.html"), outHtml, "utf8");
