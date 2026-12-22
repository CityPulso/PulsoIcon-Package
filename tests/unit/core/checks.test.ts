import type { IconData } from "pulsoicon-core";

import { ICON_NAMES, ICONS } from "pulsoicon-core/all";
import { describe, expect, it } from "vitest";

import { checkFindings } from "../../support/checks";

// Brand marks keep their own look; their check-like strokes are logos (fans of rays), not check marks.
const checkIcons = ICON_NAMES.filter((key) => !key.startsWith("brand-"));

describe("check mark motion", () => {
  it("draws every check from its short arm, through the corner, to its long arm", () => {
    const wrong = checkIcons.flatMap((key) => checkFindings(ICONS[key] as IconData).map((f) => `${key} (${f.drawing} node ${f.node}): ${f.detail}`));
    expect(wrong).toEqual([]);
  });
});
