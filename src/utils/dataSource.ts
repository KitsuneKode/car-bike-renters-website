export type DataSourceMode = "local" | "baserow";

export type DataSourceConfig = {
  mode: DataSourceMode;
  provider: "baserow" | null;
};

type EnvLike = Record<string, string | undefined>;

export function normalizeDataSourceConfig(env: EnvLike): DataSourceConfig {
  const provider = env.VITE_CRM_PROVIDER?.trim().toLowerCase();

  if (provider === "baserow") {
    return {
      mode: "baserow",
      provider: "baserow",
    };
  }

  return {
    mode: "local",
    provider: null,
  };
}

export function getDataSourceConfig(): DataSourceConfig {
  return normalizeDataSourceConfig(import.meta.env);
}

export function shouldUseRemoteCrm(env: EnvLike = import.meta.env): boolean {
  return normalizeDataSourceConfig(env).mode === "baserow";
}

export function getDataSourceMode(env: EnvLike = import.meta.env): string {
  return shouldUseRemoteCrm(env) ? "Baserow CRM" : "Local demo";
}
