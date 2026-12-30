import { cloneOptions } from '../src/lib/clone-options';

describe('cloneOptions', () => {
  it('should copy nested objects and arrays', () => {
    const source = { a: { b: [1, { c: 2 }] }, d: undefined, e: null };
    const copy = cloneOptions(source);

    expect(copy).toEqual(source);
    expect(copy.a).not.toBe(source.a);
    expect(copy.a.b[1]).not.toBe(source.a.b[1]);
  });

  it('should handle circular references', () => {
    const source: any = { name: 'root' };
    source.self = source;
    const copy = cloneOptions(source);

    expect(copy).not.toBe(source);
    expect(copy.self).toBe(copy);
  });

  it('should copy objects without a prototype', () => {
    const source = Object.assign(Object.create(null), { a: 1 });

    expect(cloneOptions(source)).toEqual({ a: 1 });
  });

  it('should ignore an own __proto__ key', () => {
    const copy: any = cloneOptions(JSON.parse('{"__proto__": {"polluted": true}, "a": 1}'));

    expect(copy.polluted).toBeUndefined();
    expect(copy.a).toBe(1);
  });
});
