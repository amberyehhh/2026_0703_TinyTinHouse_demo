const js = require("@eslint/js"),
  globals = require("globals");

// p5 會把函式放到全域，這裡只列用到的
const P5 =
  "createCanvas background colorMode random int noLoop saveCanvas hue saturation brightness color map push pop translate fill noStroke noFill stroke strokeWeight circle line abs sin cos key width height HSB PI TWO_PI";

module.exports = [
  { ignores: ["libraries/"] },
  js.configs.recommended,
  {
    files: ["sketch.js"],
    languageOptions: {
      sourceType: "script",
      globals: { ...globals.browser, ...Object.fromEntries(P5.split(" ").map(n => [n, "readonly"])) },
    },
    // setup、draw、keyPressed 由 p5 呼叫
    rules: { "no-unused-vars": ["error", { vars: "local" }] },
  },
  {
    files: ["test/*.cjs", "eslint.config.js"],
    languageOptions: { sourceType: "commonjs", globals: { ...globals.node, ...globals.browser } },
  },
];
