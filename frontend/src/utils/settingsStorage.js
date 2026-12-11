
import { defaultSettings } from "../data/defaultSettings";

const STORAGE_KEY = "snapquiz-demo-settings-v1";

export function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return { ...defaultSettings };
    }

    const parsed = JSON.parse(saved);

    if (!parsed || typeof parsed !== "object") {
      return { ...defaultSettings };
    }

    const settings = { ...defaultSettings };

    for (const key of Object.keys(defaultSettings)) {
      if (
        typeof parsed[key] ===
        typeof defaultSettings[key]
      ) {
        settings[key] = parsed[key];
      }
    }

    return settings;

  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(settings)
  );
}

export function resetSettings() {
  localStorage.removeItem(STORAGE_KEY);

  return { ...defaultSettings };
}
