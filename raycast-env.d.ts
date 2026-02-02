/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `ocr-clipboard` command */
  export type OcrClipboard = ExtensionPreferences & {}
  /** Preferences accessible in the `image-shrinker-clipboard` command */
  export type ImageShrinkerClipboard = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `ocr-clipboard` command */
  export type OcrClipboard = {}
  /** Arguments passed to the `image-shrinker-clipboard` command */
  export type ImageShrinkerClipboard = {}
}

