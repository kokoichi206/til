// テンプレートリテラル型。
{
  type ID = `P_${string}`

  const id: ID = "P_0001"
  // これはエラーになる！
  // const id2: ID = "Q_0001"

  type Product = {
    id: `P_${string}`
    name: string
  }
}

// 構造的型付け
{
  type User = { name: string }
  type Product = { name: string }

  const user: User = { name: "Poo" }
  // 構造的片付けによりこんなことも可能。
  const pro: Product = user
}

// Branded Types
// unique symbol を使いかつそれを export しないことで、
// 型の情報を迂回する経路をなくせる！！
// Always-valid domain model
declare const userBrand: unique symbol
{
  // type User = { name: string; __brand: "User" }
  type User = { name: string; [userBrand]: "User" }
  type Product = { name: string; __brand: "Product" }

  const user = { name: "Poo" } as User
  // Type 'User' is not assignable to type 'Product'.
  // Types of property '__brand' are incompatible.
  // const product: Product = user

  // ts の名前空間は、型空間と名前空間で分かれている！
  const User = (input: { name: string }): User => {
    // TODO: 必要なら validation もここでかけられる。
    return {
      name: input.name
    } as User
  }
}

// Branded Typing with primitive types
{
  // インターセクション型で無理やり追加。
  type UserID = string & { __brand: "UserID" }
  const userID: UserID = "U_001" as UserID
}
