export type RawSearchParams = Record<string, string | string[] | undefined>;

function pickFirst(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export function readStringParam(
  params: RawSearchParams,
  key: string,
  fallback = "",
): string {
  const value = pickFirst(params[key]);
  if (!value) {
    return fallback;
  }

  return value.trim();
}

export function readPositiveIntParam(
  params: RawSearchParams,
  key: string,
  fallback: number,
): number {
  const value = Number(readStringParam(params, key, `${fallback}`));
  if (!Number.isFinite(value) || value < 1) {
    return fallback;
  }

  return Math.floor(value);
}

export function readBooleanParam(params: RawSearchParams, key: string): boolean {
  const value = readStringParam(params, key, "");
  return value === "1" || value === "true" || value === "on";
}

export function buildHref(
  pathname: string,
  params: Record<string, string | number | boolean | null | undefined>,
): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "" || value === false) {
      return;
    }

    if (value === true) {
      searchParams.set(key, "1");
      return;
    }

    searchParams.set(key, String(value));
  });

  const query = searchParams.toString();
  if (!query) {
    return pathname;
  }

  return `${pathname}?${query}`;
}
