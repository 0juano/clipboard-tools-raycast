import { Clipboard, showHUD } from "@raycast/api";
import { execSync } from "child_process";
import { existsSync, mkdirSync, statSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

const PATH = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin";
const MAX_DIM = 1568;

function findBin(name: string): string {
  try {
    return execSync(`PATH="${PATH}" command -v ${name}`, {
      encoding: "utf-8",
    }).trim();
  } catch {
    throw new Error(`${name} not found. Install with: brew install ${name}`);
  }
}

function sipsGet(file: string, prop: string): number {
  const out = execSync(`sips -g ${prop} "${file}"`, { encoding: "utf-8" });
  const match = out.match(new RegExp(`${prop}:\\s*(\\d+)`));
  if (!match) throw new Error(`Failed to read ${prop}`);
  return parseInt(match[1], 10);
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export default async function Command() {
  let workdir = "";
  try {
    // Read clipboard
    const clip = await Clipboard.read();
    if (!clip.file) {
      await showHUD("❌ No image on clipboard");
      return;
    }

    // Save image to temp file
    workdir = join(tmpdir(), `clipboard-shrink-${Date.now()}`);
    mkdirSync(workdir, { recursive: true });
    const imgPath = join(workdir, "image.png");

    const filePath = clip.file.replace("file://", "");
    if (existsSync(filePath)) {
      execSync(`cp "${filePath}" "${imgPath}"`);
    } else {
      const pngpaste = findBin("pngpaste");
      try {
        execSync(`"${pngpaste}" "${imgPath}"`, { env: { PATH } });
      } catch {
        await showHUD("❌ No image on clipboard");
        return;
      }
    }

    // Get dimensions
    const origW = sipsGet(imgPath, "pixelWidth");
    const origH = sipsGet(imgPath, "pixelHeight");

    let newW = origW;
    let newH = origH;

    // Resize if needed
    if (origW > MAX_DIM || origH > MAX_DIM) {
      if (origW > origH) {
        newW = MAX_DIM;
        newH = Math.round((origH * MAX_DIM) / origW);
      } else {
        newH = MAX_DIM;
        newW = Math.round((origW * MAX_DIM) / origH);
      }
      execSync(`sips -z ${newH} ${newW} "${imgPath}" >/dev/null 2>&1`);
    }

    // Compress to JPEG
    const jpgPath = join(workdir, "image.jpg");
    execSync(
      `sips -s format jpeg -s formatOptions 85 "${imgPath}" --out "${jpgPath}" >/dev/null 2>&1`,
    );

    if (!existsSync(jpgPath)) {
      await showHUD("❌ Failed to compress image");
      return;
    }

    // Copy back to clipboard
    await Clipboard.copy({ file: jpgPath });

    const size = formatSize(statSync(jpgPath).size);
    await showHUD(`✅ ${origW}×${origH} → ${newW}×${newH} (${size})`);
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
