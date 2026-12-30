function isPlainObject(value: any): boolean {
  if (typeof value !== 'object' || value === null) return false;

  const proto = Object.getPrototypeOf(value);

  // The second check also accepts plain objects from another realm, such as an iframe or a VM context.
  return proto === null || Object.getPrototypeOf(proto) === null;
}

/**
 * Copies plain objects and arrays, so that later changes to the caller's options don't reach the client.
 * Class instances keep their identity: a copied http.Agent, for example, loses its socket pool.
 */
export function cloneOptions<T>(value: T, seen = new Map<any, any>()): T {
  const source: any = value;
  if (!Array.isArray(source) && !isPlainObject(source)) return value;
  if (seen.has(source)) return seen.get(source);

  const copy: any = Array.isArray(source) ? [] : {};
  seen.set(source, copy);
  Object.keys(source).forEach((key) => {
    if (key !== '__proto__') copy[key] = cloneOptions(source[key], seen);
  });

  return copy;
}
