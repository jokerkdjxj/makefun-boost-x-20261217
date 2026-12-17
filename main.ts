// Entry program for the make.fun Boost X bounty.
// The scored entry is the list of public X posts in POSTS.json.
// This program copies that list to the output directory and exits cleanly.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDirectory = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourceFile = join(sourceDirectory, "POSTS.json");
const outputFile = join(outputDirectory, "POSTS.json");

mkdirSync(outputDirectory, { recursive: true });

// Copy the bytes unchanged so repeated runs produce identical output.
copyFileSync(sourceFile, outputFile);

console.log(`Copied POSTS.json to ${outputFile}`);
