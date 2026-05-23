import { describe, expect, test } from "vitest";
import { STYLE_OPTIONS } from "./StyleSwitcher";

describe("STYLE_OPTIONS", () => {
  test("includes the four premium conversion mockups", () => {
    const ids = STYLE_OPTIONS.map((option) => option.id);

    expect(ids).toContain("airport_concierge");
    expect(ids).toContain("tea_garden_escape");
    expect(ids).toContain("executive_transfer");
    expect(ids).toContain("route_planner");
  });
});
