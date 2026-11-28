// CVX-TS-004 | guards + utility types
export const isString = (v: unknown): v is string => typeof v === 'string';
export const isNumber = (v: unknown): v is number => typeof v === 'number' && !Number.isNaN(v);
export const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
export const isNonNullable = <T>(v: T): v is NonNullable<T> => v !== null && v !== undefined;
export const hasKey = <K extends string>(o: unknown, k: K): o is Record<K, unknown> => isRecord(o) && k in o;

export type DeepPartial<T> = T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;
export type DeepReadonly<T> = T extends (infer U)[] ? ReadonlyArray<DeepReadonly<U>> : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;
export type Prettify<T> = { [K in keyof T]: T[K] } & {};
export type RequireAtLeastOne<T, K extends keyof T = keyof T> = Omit<T, K> & { [P in K]-?: Required<Pick<T, P>> & Partial<Omit<Pick<T, K>, P>> }[K];
export type Brand<T, B extends string> = T & { readonly __brand: B };
export type ValueOf<T> = T[keyof T];
export const assertNever = (x: never): never => { throw new Error(`Unexpected: ${String(x)}`); };
