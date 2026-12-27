import { describe, expect, it } from "vitest";
import { detectSource } from "./sources";

describe("detectSource", () => {
  it.each([
    ["https://www.google.co.in/", "", "google"],
    ["android-app://com.google.android.googlequicksearchbox/", "", "google"],
    ["https://mail.google.com/", "", "email"],
    ["https://gemini.google.com/", "", "ai-assistant"],
    ["https://chatgpt.com/", "", "ai-assistant"],
    ["https://www.bing.com/", "", "other-search"],
    ["https://l.instagram.com/", "", "instagram"],
    ["https://m.facebook.com/", "", "facebook"],
    ["https://web.whatsapp.com/", "", "whatsapp"],
    ["https://www.storyframes.in/", "", "other-site"],
    ["https://notgoogle.com/", "", "other-site"],
    ["https://coddify.in/works", "", "direct"],
    ["", "", "direct"],
    ["", "?utm_source=WhatsApp", "whatsapp"],
    ["https://www.google.com/", "?utm_source=instagram", "instagram"],
  ])("%s %s is %s", (referrer, search, expected) => {
    expect(detectSource(referrer, search, "coddify.in")).toBe(expected);
  });
});
