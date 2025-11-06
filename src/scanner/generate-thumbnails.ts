import { execSync } from "child_process";
import fs from "fs";

export function generateThumbnails(inputPath: string, outputPath: string) {
  try {
    if (fs.existsSync(outputPath)) throw new Error("Archivo ya existe");
    execSync(
      `ffmpeg -i "${inputPath}" -ss 00:00:05 -frames:v 1 "${outputPath}"`
    );
  } catch (error) {
    console.error(`Proceso interrumpido: ${error} `);
  }
}
