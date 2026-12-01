// Keep the public download URL stable while serving the owner's original PDF.
import { copyFile } from "node:fs/promises";

const source = new URL("../Jayesh_Koli_GenAI_Engineer.pdf", import.meta.url);
const download = new URL("../public/Jayesh-Koli-CV.pdf", import.meta.url);
await copyFile(source, download);
