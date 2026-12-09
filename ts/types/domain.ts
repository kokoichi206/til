// Branded Types を指定するユーティリティ型。
//
// zod 等にも brand method が用意されてたりする。
// https://zod.dev/api?id=branded-types#branded-types
declare const brand: unique symbol;
export type Brand<BaseType, BrandName extends string> = BaseType & {
  [brand]: BrandName;
};

export type User = Brand<{ id: string; name: string }, "User">;
