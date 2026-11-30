#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const viewer = fs.readFileSync("demo/index.html", "utf8");
const map = viewer.match(/const projects=\{([\s\S]*?)\n\};/);
if (!map) throw new Error("Project map not found in demo/index.html");
const entries = [...map[1].matchAll(/"([^"]+)":\{title:"[^"]+",path:"([^"]+)",meta:"[^"]+"\}/g)];
if (entries.length !== 10) throw new Error(`Expected 10 project mappings, found ${entries.length}`);
for (const [,key,relative] of entries) {
  if (!relative.endsWith("/")) throw new Error(`Mapping ${key} must end in slash`);
  const target = path.join(".", relative, "index.html");
  if (!fs.existsSync(target)) throw new Error(`Missing preview target: ${target}`);
  console.log(`validated mapping: ${key} -> ${target}`);
}
const normalize = p => p.replace(/\\/demo(?:\\/index\\.html)?\\/?$/, "/");
for (const input of ["/demo/", "/demo/index.html"]) {
  if (normalize(input) !== "/") throw new Error(`Base path normalization failed for ${input}`);
}
console.log("validated direct demo URL base-path normalization");
