#!/usr/bin/env node

import { generateComponent, generateGuard, generateInterceptor, generateService, toKebabCase } from "../dist/index.js";

const [command, name] = process.argv.slice(2);

if (command === "generate" && process.argv[3] === "component" && process.argv[4]) {
  const folder = await generateComponent(process.argv[4]);
  console.log(`Alyra component created: ${folder}`);
} else if (command === "generate" && process.argv[3] === "service" && process.argv[4]) {
  const file = await generateService(process.argv[4]);
  console.log(`Alyra service created: ${file}`);
} else if (command === "generate" && process.argv[3] === "guard" && process.argv[4]) {
  const file = await generateGuard(process.argv[4]);
  console.log(`Alyra guard created: ${file}`);
} else if (command === "generate" && process.argv[3] === "interceptor" && process.argv[4]) {
  const file = await generateInterceptor(process.argv[4]);
  console.log(`Alyra interceptor created: ${file}`);
} else if (command === "new" && name) {
  console.log(`Use alyra generate component ${toKebabCase(name)} to create a component.`);
} else {
  console.log("Alyra CLI\n\nCommands:\n  alyra generate component <name>\n  alyra generate service <name>\n  alyra generate guard <name>\n  alyra generate interceptor <name>");
}
