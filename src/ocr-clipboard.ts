import { Clipboard, showHUD } from "@raycast/api";
import { execSync } from "child_process";
import { existsSync, mkdirSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

const PATH = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin";

function findBin(name: string): string {
  try {
    return execSync(`PATH="${PATH}" command -v ${name}`, {
      encoding: "utf-8",
    }).trim();
  } catch {
    throw new Error(`${name} not found. Install with: brew install ${name}`);
  }
}

export default async function Command() {
  let workdir = "";
  try {
    const tesseract = findBin("tesseract");

    // Read clipboard
    const clip = await Clipboard.read();
    if (!clip.file) {
      await showHUD("❌ No image on clipboard");
      return;
    }

    // Save image to temp file
    workdir = join(tmpdir(), `clipboard-ocr-${Date.now()}`);
    mkdirSync(workdir, { recursive: true });
    const imgPath = join(workdir, "image.png");

    // clip.file is a file path URI — use pngpaste as fallback, or try to copy the file
    const filePath = clip.file.replace("file://", "");
    if (existsSync(filePath)) {
      execSync(`cp "${filePath}" "${imgPath}"`);
    } else {
      // Try pngpaste as fallback
      const pngpaste = findBin("pngpaste");
      try {
        execSync(`"${pngpaste}" "${imgPath}"`, { env: { PATH } });
      } catch {
        await showHUD("❌ No image on clipboard");
        return;
      }
    }

    // Run OCR
    const text = execSync(`"${tesseract}" "${imgPath}" stdout 2>/dev/null`, {
      encoding: "utf-8",
      env: { PATH },
    }).trim();

    if (!text) {
      await showHUD("❌ No text found in image");
      return;
    }

    await Clipboard.copy(text);
    await showHUD(`✅ Extracted ${text.length} chars`);
  } catch (e) {
    await showHUD(`❌ ${e instanceof Error ? e.message : "Unknown error"}`);
  } finally {
    if (workdir) {
      try {
        execSync(`rm -rf "${workdir}"`);
      } catch {
        // ignore cleanup errors
      }
    }
  }
}
