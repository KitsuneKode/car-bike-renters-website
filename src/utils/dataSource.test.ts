import { describe, expect, test } from "vitest";
import { getDataSourceMode, normalizeDataSourceConfig } from "./dataSource";

describe("data source configuration", () => {
  test("uses local mode when no CRM provider is configured", () => {
    expect(normalizeDataSourceConfig({})).toEqual({
      mode: "local",
      provider: null,
    });
  });

  test("uses Baserow mode when the public CRM provider is Baserow", () => {
    expect(normalizeDataSourceConfig({ VITE_CRM_PROVIDER: "baserow" })).toEqual({
      mode: "baserow",
      provider: "baserow",
    });
  });

  test("exposes a user-facing mode label", () => {
    expect(getDataSourceMode({})).toBe("Local demo");
    expect(getDataSourceMode({ VITE_CRM_PROVIDER: "baserow" })).toBe("Baserow CRM");
  });
});
