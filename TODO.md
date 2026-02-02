# Clipboard Tools - Raycast Store Submission

## Done
- [x] Scaffold extension with 2 no-view commands (OCR Clipboard, Image Shrinker Clipboard)
- [x] Add MIT LICENSE file
- [x] Add CHANGELOG.md with `{PR_MERGE_DATE}` placeholder
- [x] Add .gitignore
- [x] Add .eslintrc.json (Raycast config)
- [x] Add `platforms: ["macOS"]` to package.json
- [x] Fix unused imports (unlinkSync, writeFileSync)
- [x] Generate package-lock.json
- [x] Build passes, ESLint + Prettier pass

## Remaining
- [ ] Fix `author` in package.json — `0juano` not found on Raycast. Update to actual Raycast username
- [ ] Test locally with `npm run dev` (OCR with screenshot, shrinker with large image, error cases)
- [ ] Add 3-6 screenshots to `metadata/` (2000x1250px PNG, use Raycast Window Capture with "Save to Metadata")
- [ ] Fork raycast/extensions, add under `extensions/clipboard-tools/`, open PR
