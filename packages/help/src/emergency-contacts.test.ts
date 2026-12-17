import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { EMERGENCY_CONTACTS, EMERGENCY_CONTACTS_TEXT, ONTARIO_ESSENTIAL_SUPPORT_IDS, PRIMARY_EMERGENCY_CONTACT_IDS } from "./emergency-contacts.js";
import { SIGNPOSTS } from "./signposts.js";

describe("static emergency contacts", () => {
  it("imports nothing, so the shell can embed the text on its own", () => {
    const source = readFileSync(new URL("./emergency-contacts.ts", import.meta.url), "utf8");
    expect(source).not.toMatch(/^import /m);
    expect(source).not.toMatch(/\bfrom\s+["']/);
    expect(source).not.toMatch(/\bfetch\s*\(/);
  });

  it("includes 911, 988, Health811, 211, and the Ontario support lines as static text", () => {
    expect(PRIMARY_EMERGENCY_CONTACT_IDS).toEqual(["911", "988", "health811", "211"]);
    expect(ONTARIO_ESSENTIAL_SUPPORT_IDS).toEqual(["connexontario", "poison-centre"]);
    const ids = EMERGENCY_CONTACTS.map((item) => item.id);
    expect(ids).toEqual([...PRIMARY_EMERGENCY_CONTACT_IDS, ...ONTARIO_ESSENTIAL_SUPPORT_IDS]);
    const english = EMERGENCY_CONTACTS_TEXT.en;
    const french = EMERGENCY_CONTACTS_TEXT.fr;
    for (const needle of ["911", "9-8-8", "811", "211", "1-866-531-2600", "1-800-268-9017", "Health811", "ConnexOntario"]) {
      expect(english).toContain(needle);
      expect(french).toContain(needle);
    }
    expect(english).toContain("https://988.ca/");
    expect(english).toContain("https://211ontario.ca/");
    expect(french).toContain("https://health811.ontario.ca/static/guest/help-centre/calling-health811-help-centre");
    expect(french).not.toMatch(/'/);
  });

  it("matches the signpost numbers already checked for the help pack", () => {
    const byId = new Map(EMERGENCY_CONTACTS.map((item) => [item.id, item]));
    const pairs: Array<[string, string]> = [
      ["emergency-911", "911"],
      ["suicide-crisis-988", "988"],
      ["health811", "health811"],
      ["connexontario", "connexontario"],
      ["poison-centre", "poison-centre"],
      ["two-one-one", "211"],
    ];
    for (const [signpostId, contactId] of pairs) {
      const signpost = SIGNPOSTS.find((item) => item.id === signpostId);
      const contact = byId.get(contactId);
      expect(signpost?.contact).toBe(contact?.contact);
      expect(signpost?.url ?? undefined).toBe(contact?.url);
    }
  });
});
