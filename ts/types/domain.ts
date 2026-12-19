// Branded Types を指定するユーティリティ型。
//
// zod 等にも brand method が用意されてたりする。
// https://zod.dev/api?id=branded-types#branded-types
declare const brand: unique symbol;
export type Brand<BaseType, BrandName extends string> = BaseType & {
  [brand]: BrandName;
};

export type User = Brand<{ id: string; name: string }, "User">;

export type UnpaidOrder = Brand<
  {
    status: "Unpaid";
    id: string;
    paidAt: null;
    paymentMethod: null;
  },
  "Order"
>;

export type PaidOrder = Brand<
  {
    status: "Paid";
    id: string;
    paidAt: null;
    paymentMethod: null;
  },
  "Order"
>;

export type Order = UnpaidOrder | PaidOrder;
