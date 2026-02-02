# Clipboard Tools

Two commands for working with clipboard images in Raycast.

## Commands

### OCR Clipboard

Extract text from a clipboard image using Tesseract OCR and copy it to the clipboard.

### Image Shrinker Clipboard

Resize a clipboard image to a max dimension of 1568px and compress it as JPEG (85% quality). Useful for preparing screenshots before pasting into AI chat interfaces.

## Requirements

- **tesseract** — `brew install tesseract` (required for OCR)
- **pngpaste** — `brew install pngpaste` (fallback for clipboard image reading)
