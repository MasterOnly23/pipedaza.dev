import { cp, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../static-landing/", import.meta.url));
const output = fileURLToPath(new URL("../out/", import.meta.url));
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
