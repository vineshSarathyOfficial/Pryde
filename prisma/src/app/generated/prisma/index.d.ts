
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model orders
 * 
 */
export type orders = $Result.DefaultSelection<Prisma.$ordersPayload>
/**
 * Model orderstatus
 * 
 */
export type orderstatus = $Result.DefaultSelection<Prisma.$orderstatusPayload>
/**
 * Model otps
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type otps = $Result.DefaultSelection<Prisma.$otpsPayload>
/**
 * Model profiles
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type profiles = $Result.DefaultSelection<Prisma.$profilesPayload>
/**
 * Model Zone
 * 
 */
export type Zone = $Result.DefaultSelection<Prisma.$ZonePayload>
/**
 * Model Pincode
 * 
 */
export type Pincode = $Result.DefaultSelection<Prisma.$PincodePayload>
/**
 * Model CashTransaction
 * 
 */
export type CashTransaction = $Result.DefaultSelection<Prisma.$CashTransactionPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const status: {
  yetToPickUp: 'yetToPickUp',
  pickedUp: 'pickedUp',
  delivered: 'delivered'
};

export type status = (typeof status)[keyof typeof status]


export const CashTransactionStatus: {
  held_by_driver: 'held_by_driver',
  transferred_to_admin: 'transferred_to_admin',
  cancelled: 'cancelled',
  refunded: 'refunded'
};

export type CashTransactionStatus = (typeof CashTransactionStatus)[keyof typeof CashTransactionStatus]

}

export type status = $Enums.status

export const status: typeof $Enums.status

export type CashTransactionStatus = $Enums.CashTransactionStatus

export const CashTransactionStatus: typeof $Enums.CashTransactionStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Orders
 * const orders = await prisma.orders.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Orders
   * const orders = await prisma.orders.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.orders`: Exposes CRUD operations for the **orders** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.orders.findMany()
    * ```
    */
  get orders(): Prisma.ordersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orderstatus`: Exposes CRUD operations for the **orderstatus** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orderstatuses
    * const orderstatuses = await prisma.orderstatus.findMany()
    * ```
    */
  get orderstatus(): Prisma.orderstatusDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.otps`: Exposes CRUD operations for the **otps** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Otps
    * const otps = await prisma.otps.findMany()
    * ```
    */
  get otps(): Prisma.otpsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.profiles`: Exposes CRUD operations for the **profiles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Profiles
    * const profiles = await prisma.profiles.findMany()
    * ```
    */
  get profiles(): Prisma.profilesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.zone`: Exposes CRUD operations for the **Zone** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Zones
    * const zones = await prisma.zone.findMany()
    * ```
    */
  get zone(): Prisma.ZoneDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pincode`: Exposes CRUD operations for the **Pincode** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Pincodes
    * const pincodes = await prisma.pincode.findMany()
    * ```
    */
  get pincode(): Prisma.PincodeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.cashTransaction`: Exposes CRUD operations for the **CashTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CashTransactions
    * const cashTransactions = await prisma.cashTransaction.findMany()
    * ```
    */
  get cashTransaction(): Prisma.CashTransactionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    orders: 'orders',
    orderstatus: 'orderstatus',
    otps: 'otps',
    profiles: 'profiles',
    Zone: 'Zone',
    Pincode: 'Pincode',
    CashTransaction: 'CashTransaction'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "orders" | "orderstatus" | "otps" | "profiles" | "zone" | "pincode" | "cashTransaction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      orders: {
        payload: Prisma.$ordersPayload<ExtArgs>
        fields: Prisma.ordersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ordersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ordersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>
          }
          findFirst: {
            args: Prisma.ordersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ordersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>
          }
          findMany: {
            args: Prisma.ordersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>[]
          }
          create: {
            args: Prisma.ordersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>
          }
          createMany: {
            args: Prisma.ordersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ordersCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>[]
          }
          delete: {
            args: Prisma.ordersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>
          }
          update: {
            args: Prisma.ordersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>
          }
          deleteMany: {
            args: Prisma.ordersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ordersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ordersUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>[]
          }
          upsert: {
            args: Prisma.ordersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ordersPayload>
          }
          aggregate: {
            args: Prisma.OrdersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrders>
          }
          groupBy: {
            args: Prisma.ordersGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrdersGroupByOutputType>[]
          }
          count: {
            args: Prisma.ordersCountArgs<ExtArgs>
            result: $Utils.Optional<OrdersCountAggregateOutputType> | number
          }
        }
      }
      orderstatus: {
        payload: Prisma.$orderstatusPayload<ExtArgs>
        fields: Prisma.orderstatusFieldRefs
        operations: {
          findUnique: {
            args: Prisma.orderstatusFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.orderstatusFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>
          }
          findFirst: {
            args: Prisma.orderstatusFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.orderstatusFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>
          }
          findMany: {
            args: Prisma.orderstatusFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>[]
          }
          create: {
            args: Prisma.orderstatusCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>
          }
          createMany: {
            args: Prisma.orderstatusCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.orderstatusCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>[]
          }
          delete: {
            args: Prisma.orderstatusDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>
          }
          update: {
            args: Prisma.orderstatusUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>
          }
          deleteMany: {
            args: Prisma.orderstatusDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.orderstatusUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.orderstatusUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>[]
          }
          upsert: {
            args: Prisma.orderstatusUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$orderstatusPayload>
          }
          aggregate: {
            args: Prisma.OrderstatusAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrderstatus>
          }
          groupBy: {
            args: Prisma.orderstatusGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderstatusGroupByOutputType>[]
          }
          count: {
            args: Prisma.orderstatusCountArgs<ExtArgs>
            result: $Utils.Optional<OrderstatusCountAggregateOutputType> | number
          }
        }
      }
      otps: {
        payload: Prisma.$otpsPayload<ExtArgs>
        fields: Prisma.otpsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.otpsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.otpsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>
          }
          findFirst: {
            args: Prisma.otpsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.otpsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>
          }
          findMany: {
            args: Prisma.otpsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>[]
          }
          create: {
            args: Prisma.otpsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>
          }
          createMany: {
            args: Prisma.otpsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.otpsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>[]
          }
          delete: {
            args: Prisma.otpsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>
          }
          update: {
            args: Prisma.otpsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>
          }
          deleteMany: {
            args: Prisma.otpsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.otpsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.otpsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>[]
          }
          upsert: {
            args: Prisma.otpsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$otpsPayload>
          }
          aggregate: {
            args: Prisma.OtpsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOtps>
          }
          groupBy: {
            args: Prisma.otpsGroupByArgs<ExtArgs>
            result: $Utils.Optional<OtpsGroupByOutputType>[]
          }
          count: {
            args: Prisma.otpsCountArgs<ExtArgs>
            result: $Utils.Optional<OtpsCountAggregateOutputType> | number
          }
        }
      }
      profiles: {
        payload: Prisma.$profilesPayload<ExtArgs>
        fields: Prisma.profilesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.profilesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.profilesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>
          }
          findFirst: {
            args: Prisma.profilesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.profilesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>
          }
          findMany: {
            args: Prisma.profilesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>[]
          }
          create: {
            args: Prisma.profilesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>
          }
          createMany: {
            args: Prisma.profilesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.profilesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>[]
          }
          delete: {
            args: Prisma.profilesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>
          }
          update: {
            args: Prisma.profilesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>
          }
          deleteMany: {
            args: Prisma.profilesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.profilesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.profilesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>[]
          }
          upsert: {
            args: Prisma.profilesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profilesPayload>
          }
          aggregate: {
            args: Prisma.ProfilesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProfiles>
          }
          groupBy: {
            args: Prisma.profilesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProfilesGroupByOutputType>[]
          }
          count: {
            args: Prisma.profilesCountArgs<ExtArgs>
            result: $Utils.Optional<ProfilesCountAggregateOutputType> | number
          }
        }
      }
      Zone: {
        payload: Prisma.$ZonePayload<ExtArgs>
        fields: Prisma.ZoneFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ZoneFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ZoneFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findFirst: {
            args: Prisma.ZoneFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ZoneFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findMany: {
            args: Prisma.ZoneFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          create: {
            args: Prisma.ZoneCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          createMany: {
            args: Prisma.ZoneCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ZoneCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          delete: {
            args: Prisma.ZoneDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          update: {
            args: Prisma.ZoneUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          deleteMany: {
            args: Prisma.ZoneDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ZoneUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ZoneUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          upsert: {
            args: Prisma.ZoneUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          aggregate: {
            args: Prisma.ZoneAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateZone>
          }
          groupBy: {
            args: Prisma.ZoneGroupByArgs<ExtArgs>
            result: $Utils.Optional<ZoneGroupByOutputType>[]
          }
          count: {
            args: Prisma.ZoneCountArgs<ExtArgs>
            result: $Utils.Optional<ZoneCountAggregateOutputType> | number
          }
        }
      }
      Pincode: {
        payload: Prisma.$PincodePayload<ExtArgs>
        fields: Prisma.PincodeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PincodeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PincodeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>
          }
          findFirst: {
            args: Prisma.PincodeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PincodeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>
          }
          findMany: {
            args: Prisma.PincodeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>[]
          }
          create: {
            args: Prisma.PincodeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>
          }
          createMany: {
            args: Prisma.PincodeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PincodeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>[]
          }
          delete: {
            args: Prisma.PincodeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>
          }
          update: {
            args: Prisma.PincodeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>
          }
          deleteMany: {
            args: Prisma.PincodeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PincodeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PincodeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>[]
          }
          upsert: {
            args: Prisma.PincodeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PincodePayload>
          }
          aggregate: {
            args: Prisma.PincodeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePincode>
          }
          groupBy: {
            args: Prisma.PincodeGroupByArgs<ExtArgs>
            result: $Utils.Optional<PincodeGroupByOutputType>[]
          }
          count: {
            args: Prisma.PincodeCountArgs<ExtArgs>
            result: $Utils.Optional<PincodeCountAggregateOutputType> | number
          }
        }
      }
      CashTransaction: {
        payload: Prisma.$CashTransactionPayload<ExtArgs>
        fields: Prisma.CashTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CashTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CashTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>
          }
          findFirst: {
            args: Prisma.CashTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CashTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>
          }
          findMany: {
            args: Prisma.CashTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>[]
          }
          create: {
            args: Prisma.CashTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>
          }
          createMany: {
            args: Prisma.CashTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CashTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>[]
          }
          delete: {
            args: Prisma.CashTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>
          }
          update: {
            args: Prisma.CashTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>
          }
          deleteMany: {
            args: Prisma.CashTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CashTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CashTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>[]
          }
          upsert: {
            args: Prisma.CashTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashTransactionPayload>
          }
          aggregate: {
            args: Prisma.CashTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCashTransaction>
          }
          groupBy: {
            args: Prisma.CashTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<CashTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.CashTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<CashTransactionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    orders?: ordersOmit
    orderstatus?: orderstatusOmit
    otps?: otpsOmit
    profiles?: profilesOmit
    zone?: ZoneOmit
    pincode?: PincodeOmit
    cashTransaction?: CashTransactionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type OrdersCountOutputType
   */

  export type OrdersCountOutputType = {
    orderstatus: number
    cashTransactions: number
  }

  export type OrdersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orderstatus?: boolean | OrdersCountOutputTypeCountOrderstatusArgs
    cashTransactions?: boolean | OrdersCountOutputTypeCountCashTransactionsArgs
  }

  // Custom InputTypes
  /**
   * OrdersCountOutputType without action
   */
  export type OrdersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrdersCountOutputType
     */
    select?: OrdersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrdersCountOutputType without action
   */
  export type OrdersCountOutputTypeCountOrderstatusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: orderstatusWhereInput
  }

  /**
   * OrdersCountOutputType without action
   */
  export type OrdersCountOutputTypeCountCashTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashTransactionWhereInput
  }


  /**
   * Count Type ProfilesCountOutputType
   */

  export type ProfilesCountOutputType = {
    orders: number
    cashTransactions: number
  }

  export type ProfilesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | ProfilesCountOutputTypeCountOrdersArgs
    cashTransactions?: boolean | ProfilesCountOutputTypeCountCashTransactionsArgs
  }

  // Custom InputTypes
  /**
   * ProfilesCountOutputType without action
   */
  export type ProfilesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfilesCountOutputType
     */
    select?: ProfilesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProfilesCountOutputType without action
   */
  export type ProfilesCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ordersWhereInput
  }

  /**
   * ProfilesCountOutputType without action
   */
  export type ProfilesCountOutputTypeCountCashTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashTransactionWhereInput
  }


  /**
   * Count Type ZoneCountOutputType
   */

  export type ZoneCountOutputType = {
    pincodes: number
    deliveryOrders: number
    pickupOrders: number
  }

  export type ZoneCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pincodes?: boolean | ZoneCountOutputTypeCountPincodesArgs
    deliveryOrders?: boolean | ZoneCountOutputTypeCountDeliveryOrdersArgs
    pickupOrders?: boolean | ZoneCountOutputTypeCountPickupOrdersArgs
  }

  // Custom InputTypes
  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneCountOutputType
     */
    select?: ZoneCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountPincodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PincodeWhereInput
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountDeliveryOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ordersWhereInput
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountPickupOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ordersWhereInput
  }


  /**
   * Models
   */

  /**
   * Model orders
   */

  export type AggregateOrders = {
    _count: OrdersCountAggregateOutputType | null
    _avg: OrdersAvgAggregateOutputType | null
    _sum: OrdersSumAggregateOutputType | null
    _min: OrdersMinAggregateOutputType | null
    _max: OrdersMaxAggregateOutputType | null
  }

  export type OrdersAvgAggregateOutputType = {
    package_weight: Decimal | null
    package_value: Decimal | null
    amount: Decimal | null
    pickupZoneId: number | null
    deliveryZoneId: number | null
  }

  export type OrdersSumAggregateOutputType = {
    package_weight: Decimal | null
    package_value: Decimal | null
    amount: Decimal | null
    pickupZoneId: number | null
    deliveryZoneId: number | null
  }

  export type OrdersMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    pickup_location: string | null
    delivery_location: string | null
    sender_name: string | null
    sender_phone: string | null
    sender_email: string | null
    sender_address: string | null
    receiver_name: string | null
    receiver_phone: string | null
    receiver_email: string | null
    package_type: string | null
    package_weight_category: string | null
    package_weight: Decimal | null
    package_measure_unit: string | null
    package_contains: string | null
    package_value: Decimal | null
    schedule_pickup_date: Date | null
    schedule_pickup_option: string | null
    delivery_option: string | null
    payment_method: string | null
    transaction_id: string | null
    status: string | null
    receiver_address: string | null
    user_id: string | null
    deliveryPartner: string | null
    deliveryPartnerID: string | null
    amount: Decimal | null
    cash_payment_type: string | null
    pickup_pincode: string | null
    delivery_pincode: string | null
    pickupZoneId: number | null
    deliveryZoneId: number | null
    pickupPartner: string | null
    cash_collected: boolean | null
    pickupPartnerID: string | null
    cover_options: string | null
    need_cover: boolean | null
    isSecured: boolean | null
  }

  export type OrdersMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    pickup_location: string | null
    delivery_location: string | null
    sender_name: string | null
    sender_phone: string | null
    sender_email: string | null
    sender_address: string | null
    receiver_name: string | null
    receiver_phone: string | null
    receiver_email: string | null
    package_type: string | null
    package_weight_category: string | null
    package_weight: Decimal | null
    package_measure_unit: string | null
    package_contains: string | null
    package_value: Decimal | null
    schedule_pickup_date: Date | null
    schedule_pickup_option: string | null
    delivery_option: string | null
    payment_method: string | null
    transaction_id: string | null
    status: string | null
    receiver_address: string | null
    user_id: string | null
    deliveryPartner: string | null
    deliveryPartnerID: string | null
    amount: Decimal | null
    cash_payment_type: string | null
    pickup_pincode: string | null
    delivery_pincode: string | null
    pickupZoneId: number | null
    deliveryZoneId: number | null
    pickupPartner: string | null
    cash_collected: boolean | null
    pickupPartnerID: string | null
    cover_options: string | null
    need_cover: boolean | null
    isSecured: boolean | null
  }

  export type OrdersCountAggregateOutputType = {
    id: number
    created_at: number
    pickup_location: number
    delivery_location: number
    sender_name: number
    sender_phone: number
    sender_email: number
    sender_address: number
    receiver_name: number
    receiver_phone: number
    receiver_email: number
    package_type: number
    package_weight_category: number
    package_weight: number
    package_dimension_lwh: number
    package_dimension_ft: number
    package_measure_unit: number
    package_contains: number
    package_value: number
    schedule_pickup_date: number
    schedule_pickup_option: number
    delivery_option: number
    payment_method: number
    transaction_id: number
    status: number
    receiver_address: number
    user_id: number
    deliveryPartner: number
    deliveryPartnerID: number
    amount: number
    cash_payment_type: number
    otp: number
    pickup_pincode: number
    delivery_pincode: number
    pickupZoneId: number
    deliveryZoneId: number
    pickupPartner: number
    cash_collected: number
    pickupPartnerID: number
    cover_options: number
    need_cover: number
    isSecured: number
    _all: number
  }


  export type OrdersAvgAggregateInputType = {
    package_weight?: true
    package_value?: true
    amount?: true
    pickupZoneId?: true
    deliveryZoneId?: true
  }

  export type OrdersSumAggregateInputType = {
    package_weight?: true
    package_value?: true
    amount?: true
    pickupZoneId?: true
    deliveryZoneId?: true
  }

  export type OrdersMinAggregateInputType = {
    id?: true
    created_at?: true
    pickup_location?: true
    delivery_location?: true
    sender_name?: true
    sender_phone?: true
    sender_email?: true
    sender_address?: true
    receiver_name?: true
    receiver_phone?: true
    receiver_email?: true
    package_type?: true
    package_weight_category?: true
    package_weight?: true
    package_measure_unit?: true
    package_contains?: true
    package_value?: true
    schedule_pickup_date?: true
    schedule_pickup_option?: true
    delivery_option?: true
    payment_method?: true
    transaction_id?: true
    status?: true
    receiver_address?: true
    user_id?: true
    deliveryPartner?: true
    deliveryPartnerID?: true
    amount?: true
    cash_payment_type?: true
    pickup_pincode?: true
    delivery_pincode?: true
    pickupZoneId?: true
    deliveryZoneId?: true
    pickupPartner?: true
    cash_collected?: true
    pickupPartnerID?: true
    cover_options?: true
    need_cover?: true
    isSecured?: true
  }

  export type OrdersMaxAggregateInputType = {
    id?: true
    created_at?: true
    pickup_location?: true
    delivery_location?: true
    sender_name?: true
    sender_phone?: true
    sender_email?: true
    sender_address?: true
    receiver_name?: true
    receiver_phone?: true
    receiver_email?: true
    package_type?: true
    package_weight_category?: true
    package_weight?: true
    package_measure_unit?: true
    package_contains?: true
    package_value?: true
    schedule_pickup_date?: true
    schedule_pickup_option?: true
    delivery_option?: true
    payment_method?: true
    transaction_id?: true
    status?: true
    receiver_address?: true
    user_id?: true
    deliveryPartner?: true
    deliveryPartnerID?: true
    amount?: true
    cash_payment_type?: true
    pickup_pincode?: true
    delivery_pincode?: true
    pickupZoneId?: true
    deliveryZoneId?: true
    pickupPartner?: true
    cash_collected?: true
    pickupPartnerID?: true
    cover_options?: true
    need_cover?: true
    isSecured?: true
  }

  export type OrdersCountAggregateInputType = {
    id?: true
    created_at?: true
    pickup_location?: true
    delivery_location?: true
    sender_name?: true
    sender_phone?: true
    sender_email?: true
    sender_address?: true
    receiver_name?: true
    receiver_phone?: true
    receiver_email?: true
    package_type?: true
    package_weight_category?: true
    package_weight?: true
    package_dimension_lwh?: true
    package_dimension_ft?: true
    package_measure_unit?: true
    package_contains?: true
    package_value?: true
    schedule_pickup_date?: true
    schedule_pickup_option?: true
    delivery_option?: true
    payment_method?: true
    transaction_id?: true
    status?: true
    receiver_address?: true
    user_id?: true
    deliveryPartner?: true
    deliveryPartnerID?: true
    amount?: true
    cash_payment_type?: true
    otp?: true
    pickup_pincode?: true
    delivery_pincode?: true
    pickupZoneId?: true
    deliveryZoneId?: true
    pickupPartner?: true
    cash_collected?: true
    pickupPartnerID?: true
    cover_options?: true
    need_cover?: true
    isSecured?: true
    _all?: true
  }

  export type OrdersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which orders to aggregate.
     */
    where?: ordersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orders to fetch.
     */
    orderBy?: ordersOrderByWithRelationInput | ordersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ordersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned orders
    **/
    _count?: true | OrdersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrdersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrdersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrdersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrdersMaxAggregateInputType
  }

  export type GetOrdersAggregateType<T extends OrdersAggregateArgs> = {
        [P in keyof T & keyof AggregateOrders]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrders[P]>
      : GetScalarType<T[P], AggregateOrders[P]>
  }




  export type ordersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ordersWhereInput
    orderBy?: ordersOrderByWithAggregationInput | ordersOrderByWithAggregationInput[]
    by: OrdersScalarFieldEnum[] | OrdersScalarFieldEnum
    having?: ordersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrdersCountAggregateInputType | true
    _avg?: OrdersAvgAggregateInputType
    _sum?: OrdersSumAggregateInputType
    _min?: OrdersMinAggregateInputType
    _max?: OrdersMaxAggregateInputType
  }

  export type OrdersGroupByOutputType = {
    id: string
    created_at: Date | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal
    package_dimension_lwh: JsonValue | null
    package_dimension_ft: JsonValue | null
    package_measure_unit: string
    package_contains: string | null
    package_value: Decimal
    schedule_pickup_date: Date
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner: string | null
    deliveryPartnerID: string | null
    amount: Decimal | null
    cash_payment_type: string | null
    otp: JsonValue | null
    pickup_pincode: string | null
    delivery_pincode: string | null
    pickupZoneId: number | null
    deliveryZoneId: number | null
    pickupPartner: string | null
    cash_collected: boolean | null
    pickupPartnerID: string | null
    cover_options: string | null
    need_cover: boolean | null
    isSecured: boolean | null
    _count: OrdersCountAggregateOutputType | null
    _avg: OrdersAvgAggregateOutputType | null
    _sum: OrdersSumAggregateOutputType | null
    _min: OrdersMinAggregateOutputType | null
    _max: OrdersMaxAggregateOutputType | null
  }

  type GetOrdersGroupByPayload<T extends ordersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrdersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrdersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrdersGroupByOutputType[P]>
            : GetScalarType<T[P], OrdersGroupByOutputType[P]>
        }
      >
    >


  export type ordersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    pickup_location?: boolean
    delivery_location?: boolean
    sender_name?: boolean
    sender_phone?: boolean
    sender_email?: boolean
    sender_address?: boolean
    receiver_name?: boolean
    receiver_phone?: boolean
    receiver_email?: boolean
    package_type?: boolean
    package_weight_category?: boolean
    package_weight?: boolean
    package_dimension_lwh?: boolean
    package_dimension_ft?: boolean
    package_measure_unit?: boolean
    package_contains?: boolean
    package_value?: boolean
    schedule_pickup_date?: boolean
    schedule_pickup_option?: boolean
    delivery_option?: boolean
    payment_method?: boolean
    transaction_id?: boolean
    status?: boolean
    receiver_address?: boolean
    user_id?: boolean
    deliveryPartner?: boolean
    deliveryPartnerID?: boolean
    amount?: boolean
    cash_payment_type?: boolean
    otp?: boolean
    pickup_pincode?: boolean
    delivery_pincode?: boolean
    pickupZoneId?: boolean
    deliveryZoneId?: boolean
    pickupPartner?: boolean
    cash_collected?: boolean
    pickupPartnerID?: boolean
    cover_options?: boolean
    need_cover?: boolean
    isSecured?: boolean
    deliveryZone?: boolean | orders$deliveryZoneArgs<ExtArgs>
    pickupZone?: boolean | orders$pickupZoneArgs<ExtArgs>
    profiles?: boolean | profilesDefaultArgs<ExtArgs>
    orderstatus?: boolean | orders$orderstatusArgs<ExtArgs>
    cashTransactions?: boolean | orders$cashTransactionsArgs<ExtArgs>
    _count?: boolean | OrdersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orders"]>

  export type ordersSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    pickup_location?: boolean
    delivery_location?: boolean
    sender_name?: boolean
    sender_phone?: boolean
    sender_email?: boolean
    sender_address?: boolean
    receiver_name?: boolean
    receiver_phone?: boolean
    receiver_email?: boolean
    package_type?: boolean
    package_weight_category?: boolean
    package_weight?: boolean
    package_dimension_lwh?: boolean
    package_dimension_ft?: boolean
    package_measure_unit?: boolean
    package_contains?: boolean
    package_value?: boolean
    schedule_pickup_date?: boolean
    schedule_pickup_option?: boolean
    delivery_option?: boolean
    payment_method?: boolean
    transaction_id?: boolean
    status?: boolean
    receiver_address?: boolean
    user_id?: boolean
    deliveryPartner?: boolean
    deliveryPartnerID?: boolean
    amount?: boolean
    cash_payment_type?: boolean
    otp?: boolean
    pickup_pincode?: boolean
    delivery_pincode?: boolean
    pickupZoneId?: boolean
    deliveryZoneId?: boolean
    pickupPartner?: boolean
    cash_collected?: boolean
    pickupPartnerID?: boolean
    cover_options?: boolean
    need_cover?: boolean
    isSecured?: boolean
    deliveryZone?: boolean | orders$deliveryZoneArgs<ExtArgs>
    pickupZone?: boolean | orders$pickupZoneArgs<ExtArgs>
    profiles?: boolean | profilesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orders"]>

  export type ordersSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    pickup_location?: boolean
    delivery_location?: boolean
    sender_name?: boolean
    sender_phone?: boolean
    sender_email?: boolean
    sender_address?: boolean
    receiver_name?: boolean
    receiver_phone?: boolean
    receiver_email?: boolean
    package_type?: boolean
    package_weight_category?: boolean
    package_weight?: boolean
    package_dimension_lwh?: boolean
    package_dimension_ft?: boolean
    package_measure_unit?: boolean
    package_contains?: boolean
    package_value?: boolean
    schedule_pickup_date?: boolean
    schedule_pickup_option?: boolean
    delivery_option?: boolean
    payment_method?: boolean
    transaction_id?: boolean
    status?: boolean
    receiver_address?: boolean
    user_id?: boolean
    deliveryPartner?: boolean
    deliveryPartnerID?: boolean
    amount?: boolean
    cash_payment_type?: boolean
    otp?: boolean
    pickup_pincode?: boolean
    delivery_pincode?: boolean
    pickupZoneId?: boolean
    deliveryZoneId?: boolean
    pickupPartner?: boolean
    cash_collected?: boolean
    pickupPartnerID?: boolean
    cover_options?: boolean
    need_cover?: boolean
    isSecured?: boolean
    deliveryZone?: boolean | orders$deliveryZoneArgs<ExtArgs>
    pickupZone?: boolean | orders$pickupZoneArgs<ExtArgs>
    profiles?: boolean | profilesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orders"]>

  export type ordersSelectScalar = {
    id?: boolean
    created_at?: boolean
    pickup_location?: boolean
    delivery_location?: boolean
    sender_name?: boolean
    sender_phone?: boolean
    sender_email?: boolean
    sender_address?: boolean
    receiver_name?: boolean
    receiver_phone?: boolean
    receiver_email?: boolean
    package_type?: boolean
    package_weight_category?: boolean
    package_weight?: boolean
    package_dimension_lwh?: boolean
    package_dimension_ft?: boolean
    package_measure_unit?: boolean
    package_contains?: boolean
    package_value?: boolean
    schedule_pickup_date?: boolean
    schedule_pickup_option?: boolean
    delivery_option?: boolean
    payment_method?: boolean
    transaction_id?: boolean
    status?: boolean
    receiver_address?: boolean
    user_id?: boolean
    deliveryPartner?: boolean
    deliveryPartnerID?: boolean
    amount?: boolean
    cash_payment_type?: boolean
    otp?: boolean
    pickup_pincode?: boolean
    delivery_pincode?: boolean
    pickupZoneId?: boolean
    deliveryZoneId?: boolean
    pickupPartner?: boolean
    cash_collected?: boolean
    pickupPartnerID?: boolean
    cover_options?: boolean
    need_cover?: boolean
    isSecured?: boolean
  }

  export type ordersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "pickup_location" | "delivery_location" | "sender_name" | "sender_phone" | "sender_email" | "sender_address" | "receiver_name" | "receiver_phone" | "receiver_email" | "package_type" | "package_weight_category" | "package_weight" | "package_dimension_lwh" | "package_dimension_ft" | "package_measure_unit" | "package_contains" | "package_value" | "schedule_pickup_date" | "schedule_pickup_option" | "delivery_option" | "payment_method" | "transaction_id" | "status" | "receiver_address" | "user_id" | "deliveryPartner" | "deliveryPartnerID" | "amount" | "cash_payment_type" | "otp" | "pickup_pincode" | "delivery_pincode" | "pickupZoneId" | "deliveryZoneId" | "pickupPartner" | "cash_collected" | "pickupPartnerID" | "cover_options" | "need_cover" | "isSecured", ExtArgs["result"]["orders"]>
  export type ordersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deliveryZone?: boolean | orders$deliveryZoneArgs<ExtArgs>
    pickupZone?: boolean | orders$pickupZoneArgs<ExtArgs>
    profiles?: boolean | profilesDefaultArgs<ExtArgs>
    orderstatus?: boolean | orders$orderstatusArgs<ExtArgs>
    cashTransactions?: boolean | orders$cashTransactionsArgs<ExtArgs>
    _count?: boolean | OrdersCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ordersIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deliveryZone?: boolean | orders$deliveryZoneArgs<ExtArgs>
    pickupZone?: boolean | orders$pickupZoneArgs<ExtArgs>
    profiles?: boolean | profilesDefaultArgs<ExtArgs>
  }
  export type ordersIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deliveryZone?: boolean | orders$deliveryZoneArgs<ExtArgs>
    pickupZone?: boolean | orders$pickupZoneArgs<ExtArgs>
    profiles?: boolean | profilesDefaultArgs<ExtArgs>
  }

  export type $ordersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "orders"
    objects: {
      deliveryZone: Prisma.$ZonePayload<ExtArgs> | null
      pickupZone: Prisma.$ZonePayload<ExtArgs> | null
      profiles: Prisma.$profilesPayload<ExtArgs>
      orderstatus: Prisma.$orderstatusPayload<ExtArgs>[]
      cashTransactions: Prisma.$CashTransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date | null
      pickup_location: string
      delivery_location: string
      sender_name: string
      sender_phone: string
      sender_email: string | null
      sender_address: string
      receiver_name: string
      receiver_phone: string
      receiver_email: string | null
      package_type: string
      package_weight_category: string
      package_weight: Prisma.Decimal
      package_dimension_lwh: Prisma.JsonValue | null
      package_dimension_ft: Prisma.JsonValue | null
      package_measure_unit: string
      package_contains: string | null
      package_value: Prisma.Decimal
      schedule_pickup_date: Date
      schedule_pickup_option: string
      delivery_option: string
      payment_method: string
      transaction_id: string
      status: string
      receiver_address: string
      user_id: string
      deliveryPartner: string | null
      deliveryPartnerID: string | null
      amount: Prisma.Decimal | null
      cash_payment_type: string | null
      otp: Prisma.JsonValue | null
      pickup_pincode: string | null
      delivery_pincode: string | null
      pickupZoneId: number | null
      deliveryZoneId: number | null
      pickupPartner: string | null
      cash_collected: boolean | null
      pickupPartnerID: string | null
      cover_options: string | null
      need_cover: boolean | null
      isSecured: boolean | null
    }, ExtArgs["result"]["orders"]>
    composites: {}
  }

  type ordersGetPayload<S extends boolean | null | undefined | ordersDefaultArgs> = $Result.GetResult<Prisma.$ordersPayload, S>

  type ordersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ordersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrdersCountAggregateInputType | true
    }

  export interface ordersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['orders'], meta: { name: 'orders' } }
    /**
     * Find zero or one Orders that matches the filter.
     * @param {ordersFindUniqueArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ordersFindUniqueArgs>(args: SelectSubset<T, ordersFindUniqueArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Orders that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ordersFindUniqueOrThrowArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ordersFindUniqueOrThrowArgs>(args: SelectSubset<T, ordersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ordersFindFirstArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ordersFindFirstArgs>(args?: SelectSubset<T, ordersFindFirstArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Orders that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ordersFindFirstOrThrowArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ordersFindFirstOrThrowArgs>(args?: SelectSubset<T, ordersFindFirstOrThrowArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ordersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.orders.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.orders.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ordersWithIdOnly = await prisma.orders.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ordersFindManyArgs>(args?: SelectSubset<T, ordersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Orders.
     * @param {ordersCreateArgs} args - Arguments to create a Orders.
     * @example
     * // Create one Orders
     * const Orders = await prisma.orders.create({
     *   data: {
     *     // ... data to create a Orders
     *   }
     * })
     * 
     */
    create<T extends ordersCreateArgs>(args: SelectSubset<T, ordersCreateArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {ordersCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const orders = await prisma.orders.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ordersCreateManyArgs>(args?: SelectSubset<T, ordersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {ordersCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const orders = await prisma.orders.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const ordersWithIdOnly = await prisma.orders.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ordersCreateManyAndReturnArgs>(args?: SelectSubset<T, ordersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Orders.
     * @param {ordersDeleteArgs} args - Arguments to delete one Orders.
     * @example
     * // Delete one Orders
     * const Orders = await prisma.orders.delete({
     *   where: {
     *     // ... filter to delete one Orders
     *   }
     * })
     * 
     */
    delete<T extends ordersDeleteArgs>(args: SelectSubset<T, ordersDeleteArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Orders.
     * @param {ordersUpdateArgs} args - Arguments to update one Orders.
     * @example
     * // Update one Orders
     * const orders = await prisma.orders.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ordersUpdateArgs>(args: SelectSubset<T, ordersUpdateArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {ordersDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.orders.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ordersDeleteManyArgs>(args?: SelectSubset<T, ordersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ordersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const orders = await prisma.orders.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ordersUpdateManyArgs>(args: SelectSubset<T, ordersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {ordersUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const orders = await prisma.orders.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const ordersWithIdOnly = await prisma.orders.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ordersUpdateManyAndReturnArgs>(args: SelectSubset<T, ordersUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Orders.
     * @param {ordersUpsertArgs} args - Arguments to update or create a Orders.
     * @example
     * // Update or create a Orders
     * const orders = await prisma.orders.upsert({
     *   create: {
     *     // ... data to create a Orders
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Orders we want to update
     *   }
     * })
     */
    upsert<T extends ordersUpsertArgs>(args: SelectSubset<T, ordersUpsertArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ordersCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.orders.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends ordersCountArgs>(
      args?: Subset<T, ordersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrdersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrdersAggregateArgs>(args: Subset<T, OrdersAggregateArgs>): Prisma.PrismaPromise<GetOrdersAggregateType<T>>

    /**
     * Group by Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ordersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ordersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ordersGroupByArgs['orderBy'] }
        : { orderBy?: ordersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ordersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrdersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the orders model
   */
  readonly fields: ordersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for orders.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ordersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    deliveryZone<T extends orders$deliveryZoneArgs<ExtArgs> = {}>(args?: Subset<T, orders$deliveryZoneArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    pickupZone<T extends orders$pickupZoneArgs<ExtArgs> = {}>(args?: Subset<T, orders$pickupZoneArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    profiles<T extends profilesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, profilesDefaultArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    orderstatus<T extends orders$orderstatusArgs<ExtArgs> = {}>(args?: Subset<T, orders$orderstatusArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cashTransactions<T extends orders$cashTransactionsArgs<ExtArgs> = {}>(args?: Subset<T, orders$cashTransactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the orders model
   */
  interface ordersFieldRefs {
    readonly id: FieldRef<"orders", 'String'>
    readonly created_at: FieldRef<"orders", 'DateTime'>
    readonly pickup_location: FieldRef<"orders", 'String'>
    readonly delivery_location: FieldRef<"orders", 'String'>
    readonly sender_name: FieldRef<"orders", 'String'>
    readonly sender_phone: FieldRef<"orders", 'String'>
    readonly sender_email: FieldRef<"orders", 'String'>
    readonly sender_address: FieldRef<"orders", 'String'>
    readonly receiver_name: FieldRef<"orders", 'String'>
    readonly receiver_phone: FieldRef<"orders", 'String'>
    readonly receiver_email: FieldRef<"orders", 'String'>
    readonly package_type: FieldRef<"orders", 'String'>
    readonly package_weight_category: FieldRef<"orders", 'String'>
    readonly package_weight: FieldRef<"orders", 'Decimal'>
    readonly package_dimension_lwh: FieldRef<"orders", 'Json'>
    readonly package_dimension_ft: FieldRef<"orders", 'Json'>
    readonly package_measure_unit: FieldRef<"orders", 'String'>
    readonly package_contains: FieldRef<"orders", 'String'>
    readonly package_value: FieldRef<"orders", 'Decimal'>
    readonly schedule_pickup_date: FieldRef<"orders", 'DateTime'>
    readonly schedule_pickup_option: FieldRef<"orders", 'String'>
    readonly delivery_option: FieldRef<"orders", 'String'>
    readonly payment_method: FieldRef<"orders", 'String'>
    readonly transaction_id: FieldRef<"orders", 'String'>
    readonly status: FieldRef<"orders", 'String'>
    readonly receiver_address: FieldRef<"orders", 'String'>
    readonly user_id: FieldRef<"orders", 'String'>
    readonly deliveryPartner: FieldRef<"orders", 'String'>
    readonly deliveryPartnerID: FieldRef<"orders", 'String'>
    readonly amount: FieldRef<"orders", 'Decimal'>
    readonly cash_payment_type: FieldRef<"orders", 'String'>
    readonly otp: FieldRef<"orders", 'Json'>
    readonly pickup_pincode: FieldRef<"orders", 'String'>
    readonly delivery_pincode: FieldRef<"orders", 'String'>
    readonly pickupZoneId: FieldRef<"orders", 'Int'>
    readonly deliveryZoneId: FieldRef<"orders", 'Int'>
    readonly pickupPartner: FieldRef<"orders", 'String'>
    readonly cash_collected: FieldRef<"orders", 'Boolean'>
    readonly pickupPartnerID: FieldRef<"orders", 'String'>
    readonly cover_options: FieldRef<"orders", 'String'>
    readonly need_cover: FieldRef<"orders", 'Boolean'>
    readonly isSecured: FieldRef<"orders", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * orders findUnique
   */
  export type ordersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * Filter, which orders to fetch.
     */
    where: ordersWhereUniqueInput
  }

  /**
   * orders findUniqueOrThrow
   */
  export type ordersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * Filter, which orders to fetch.
     */
    where: ordersWhereUniqueInput
  }

  /**
   * orders findFirst
   */
  export type ordersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * Filter, which orders to fetch.
     */
    where?: ordersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orders to fetch.
     */
    orderBy?: ordersOrderByWithRelationInput | ordersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for orders.
     */
    cursor?: ordersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of orders.
     */
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * orders findFirstOrThrow
   */
  export type ordersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * Filter, which orders to fetch.
     */
    where?: ordersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orders to fetch.
     */
    orderBy?: ordersOrderByWithRelationInput | ordersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for orders.
     */
    cursor?: ordersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of orders.
     */
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * orders findMany
   */
  export type ordersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * Filter, which orders to fetch.
     */
    where?: ordersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orders to fetch.
     */
    orderBy?: ordersOrderByWithRelationInput | ordersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing orders.
     */
    cursor?: ordersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orders.
     */
    skip?: number
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * orders create
   */
  export type ordersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * The data needed to create a orders.
     */
    data: XOR<ordersCreateInput, ordersUncheckedCreateInput>
  }

  /**
   * orders createMany
   */
  export type ordersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many orders.
     */
    data: ordersCreateManyInput | ordersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * orders createManyAndReturn
   */
  export type ordersCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * The data used to create many orders.
     */
    data: ordersCreateManyInput | ordersCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * orders update
   */
  export type ordersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * The data needed to update a orders.
     */
    data: XOR<ordersUpdateInput, ordersUncheckedUpdateInput>
    /**
     * Choose, which orders to update.
     */
    where: ordersWhereUniqueInput
  }

  /**
   * orders updateMany
   */
  export type ordersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update orders.
     */
    data: XOR<ordersUpdateManyMutationInput, ordersUncheckedUpdateManyInput>
    /**
     * Filter which orders to update
     */
    where?: ordersWhereInput
    /**
     * Limit how many orders to update.
     */
    limit?: number
  }

  /**
   * orders updateManyAndReturn
   */
  export type ordersUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * The data used to update orders.
     */
    data: XOR<ordersUpdateManyMutationInput, ordersUncheckedUpdateManyInput>
    /**
     * Filter which orders to update
     */
    where?: ordersWhereInput
    /**
     * Limit how many orders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * orders upsert
   */
  export type ordersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * The filter to search for the orders to update in case it exists.
     */
    where: ordersWhereUniqueInput
    /**
     * In case the orders found by the `where` argument doesn't exist, create a new orders with this data.
     */
    create: XOR<ordersCreateInput, ordersUncheckedCreateInput>
    /**
     * In case the orders was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ordersUpdateInput, ordersUncheckedUpdateInput>
  }

  /**
   * orders delete
   */
  export type ordersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    /**
     * Filter which orders to delete.
     */
    where: ordersWhereUniqueInput
  }

  /**
   * orders deleteMany
   */
  export type ordersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which orders to delete
     */
    where?: ordersWhereInput
    /**
     * Limit how many orders to delete.
     */
    limit?: number
  }

  /**
   * orders.deliveryZone
   */
  export type orders$deliveryZoneArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    where?: ZoneWhereInput
  }

  /**
   * orders.pickupZone
   */
  export type orders$pickupZoneArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    where?: ZoneWhereInput
  }

  /**
   * orders.orderstatus
   */
  export type orders$orderstatusArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    where?: orderstatusWhereInput
    orderBy?: orderstatusOrderByWithRelationInput | orderstatusOrderByWithRelationInput[]
    cursor?: orderstatusWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderstatusScalarFieldEnum | OrderstatusScalarFieldEnum[]
  }

  /**
   * orders.cashTransactions
   */
  export type orders$cashTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    where?: CashTransactionWhereInput
    orderBy?: CashTransactionOrderByWithRelationInput | CashTransactionOrderByWithRelationInput[]
    cursor?: CashTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CashTransactionScalarFieldEnum | CashTransactionScalarFieldEnum[]
  }

  /**
   * orders without action
   */
  export type ordersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
  }


  /**
   * Model orderstatus
   */

  export type AggregateOrderstatus = {
    _count: OrderstatusCountAggregateOutputType | null
    _min: OrderstatusMinAggregateOutputType | null
    _max: OrderstatusMaxAggregateOutputType | null
  }

  export type OrderstatusMinAggregateOutputType = {
    id: string | null
    order_id: string | null
    status: string | null
    created_at: Date | null
    updated_at: Date | null
    description: string | null
  }

  export type OrderstatusMaxAggregateOutputType = {
    id: string | null
    order_id: string | null
    status: string | null
    created_at: Date | null
    updated_at: Date | null
    description: string | null
  }

  export type OrderstatusCountAggregateOutputType = {
    id: number
    order_id: number
    status: number
    created_at: number
    updated_at: number
    description: number
    _all: number
  }


  export type OrderstatusMinAggregateInputType = {
    id?: true
    order_id?: true
    status?: true
    created_at?: true
    updated_at?: true
    description?: true
  }

  export type OrderstatusMaxAggregateInputType = {
    id?: true
    order_id?: true
    status?: true
    created_at?: true
    updated_at?: true
    description?: true
  }

  export type OrderstatusCountAggregateInputType = {
    id?: true
    order_id?: true
    status?: true
    created_at?: true
    updated_at?: true
    description?: true
    _all?: true
  }

  export type OrderstatusAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which orderstatus to aggregate.
     */
    where?: orderstatusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orderstatuses to fetch.
     */
    orderBy?: orderstatusOrderByWithRelationInput | orderstatusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: orderstatusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orderstatuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orderstatuses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned orderstatuses
    **/
    _count?: true | OrderstatusCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderstatusMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderstatusMaxAggregateInputType
  }

  export type GetOrderstatusAggregateType<T extends OrderstatusAggregateArgs> = {
        [P in keyof T & keyof AggregateOrderstatus]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrderstatus[P]>
      : GetScalarType<T[P], AggregateOrderstatus[P]>
  }




  export type orderstatusGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: orderstatusWhereInput
    orderBy?: orderstatusOrderByWithAggregationInput | orderstatusOrderByWithAggregationInput[]
    by: OrderstatusScalarFieldEnum[] | OrderstatusScalarFieldEnum
    having?: orderstatusScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderstatusCountAggregateInputType | true
    _min?: OrderstatusMinAggregateInputType
    _max?: OrderstatusMaxAggregateInputType
  }

  export type OrderstatusGroupByOutputType = {
    id: string
    order_id: string | null
    status: string
    created_at: Date | null
    updated_at: Date | null
    description: string | null
    _count: OrderstatusCountAggregateOutputType | null
    _min: OrderstatusMinAggregateOutputType | null
    _max: OrderstatusMaxAggregateOutputType | null
  }

  type GetOrderstatusGroupByPayload<T extends orderstatusGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderstatusGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderstatusGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderstatusGroupByOutputType[P]>
            : GetScalarType<T[P], OrderstatusGroupByOutputType[P]>
        }
      >
    >


  export type orderstatusSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    status?: boolean
    created_at?: boolean
    updated_at?: boolean
    description?: boolean
    orders?: boolean | orderstatus$ordersArgs<ExtArgs>
  }, ExtArgs["result"]["orderstatus"]>

  export type orderstatusSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    status?: boolean
    created_at?: boolean
    updated_at?: boolean
    description?: boolean
    orders?: boolean | orderstatus$ordersArgs<ExtArgs>
  }, ExtArgs["result"]["orderstatus"]>

  export type orderstatusSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    status?: boolean
    created_at?: boolean
    updated_at?: boolean
    description?: boolean
    orders?: boolean | orderstatus$ordersArgs<ExtArgs>
  }, ExtArgs["result"]["orderstatus"]>

  export type orderstatusSelectScalar = {
    id?: boolean
    order_id?: boolean
    status?: boolean
    created_at?: boolean
    updated_at?: boolean
    description?: boolean
  }

  export type orderstatusOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "order_id" | "status" | "created_at" | "updated_at" | "description", ExtArgs["result"]["orderstatus"]>
  export type orderstatusInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | orderstatus$ordersArgs<ExtArgs>
  }
  export type orderstatusIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | orderstatus$ordersArgs<ExtArgs>
  }
  export type orderstatusIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | orderstatus$ordersArgs<ExtArgs>
  }

  export type $orderstatusPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "orderstatus"
    objects: {
      orders: Prisma.$ordersPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      order_id: string | null
      status: string
      created_at: Date | null
      updated_at: Date | null
      description: string | null
    }, ExtArgs["result"]["orderstatus"]>
    composites: {}
  }

  type orderstatusGetPayload<S extends boolean | null | undefined | orderstatusDefaultArgs> = $Result.GetResult<Prisma.$orderstatusPayload, S>

  type orderstatusCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<orderstatusFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderstatusCountAggregateInputType | true
    }

  export interface orderstatusDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['orderstatus'], meta: { name: 'orderstatus' } }
    /**
     * Find zero or one Orderstatus that matches the filter.
     * @param {orderstatusFindUniqueArgs} args - Arguments to find a Orderstatus
     * @example
     * // Get one Orderstatus
     * const orderstatus = await prisma.orderstatus.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends orderstatusFindUniqueArgs>(args: SelectSubset<T, orderstatusFindUniqueArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Orderstatus that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {orderstatusFindUniqueOrThrowArgs} args - Arguments to find a Orderstatus
     * @example
     * // Get one Orderstatus
     * const orderstatus = await prisma.orderstatus.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends orderstatusFindUniqueOrThrowArgs>(args: SelectSubset<T, orderstatusFindUniqueOrThrowArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Orderstatus that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orderstatusFindFirstArgs} args - Arguments to find a Orderstatus
     * @example
     * // Get one Orderstatus
     * const orderstatus = await prisma.orderstatus.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends orderstatusFindFirstArgs>(args?: SelectSubset<T, orderstatusFindFirstArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Orderstatus that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orderstatusFindFirstOrThrowArgs} args - Arguments to find a Orderstatus
     * @example
     * // Get one Orderstatus
     * const orderstatus = await prisma.orderstatus.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends orderstatusFindFirstOrThrowArgs>(args?: SelectSubset<T, orderstatusFindFirstOrThrowArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orderstatuses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orderstatusFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orderstatuses
     * const orderstatuses = await prisma.orderstatus.findMany()
     * 
     * // Get first 10 Orderstatuses
     * const orderstatuses = await prisma.orderstatus.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderstatusWithIdOnly = await prisma.orderstatus.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends orderstatusFindManyArgs>(args?: SelectSubset<T, orderstatusFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Orderstatus.
     * @param {orderstatusCreateArgs} args - Arguments to create a Orderstatus.
     * @example
     * // Create one Orderstatus
     * const Orderstatus = await prisma.orderstatus.create({
     *   data: {
     *     // ... data to create a Orderstatus
     *   }
     * })
     * 
     */
    create<T extends orderstatusCreateArgs>(args: SelectSubset<T, orderstatusCreateArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orderstatuses.
     * @param {orderstatusCreateManyArgs} args - Arguments to create many Orderstatuses.
     * @example
     * // Create many Orderstatuses
     * const orderstatus = await prisma.orderstatus.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends orderstatusCreateManyArgs>(args?: SelectSubset<T, orderstatusCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orderstatuses and returns the data saved in the database.
     * @param {orderstatusCreateManyAndReturnArgs} args - Arguments to create many Orderstatuses.
     * @example
     * // Create many Orderstatuses
     * const orderstatus = await prisma.orderstatus.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orderstatuses and only return the `id`
     * const orderstatusWithIdOnly = await prisma.orderstatus.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends orderstatusCreateManyAndReturnArgs>(args?: SelectSubset<T, orderstatusCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Orderstatus.
     * @param {orderstatusDeleteArgs} args - Arguments to delete one Orderstatus.
     * @example
     * // Delete one Orderstatus
     * const Orderstatus = await prisma.orderstatus.delete({
     *   where: {
     *     // ... filter to delete one Orderstatus
     *   }
     * })
     * 
     */
    delete<T extends orderstatusDeleteArgs>(args: SelectSubset<T, orderstatusDeleteArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Orderstatus.
     * @param {orderstatusUpdateArgs} args - Arguments to update one Orderstatus.
     * @example
     * // Update one Orderstatus
     * const orderstatus = await prisma.orderstatus.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends orderstatusUpdateArgs>(args: SelectSubset<T, orderstatusUpdateArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orderstatuses.
     * @param {orderstatusDeleteManyArgs} args - Arguments to filter Orderstatuses to delete.
     * @example
     * // Delete a few Orderstatuses
     * const { count } = await prisma.orderstatus.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends orderstatusDeleteManyArgs>(args?: SelectSubset<T, orderstatusDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orderstatuses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orderstatusUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orderstatuses
     * const orderstatus = await prisma.orderstatus.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends orderstatusUpdateManyArgs>(args: SelectSubset<T, orderstatusUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orderstatuses and returns the data updated in the database.
     * @param {orderstatusUpdateManyAndReturnArgs} args - Arguments to update many Orderstatuses.
     * @example
     * // Update many Orderstatuses
     * const orderstatus = await prisma.orderstatus.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orderstatuses and only return the `id`
     * const orderstatusWithIdOnly = await prisma.orderstatus.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends orderstatusUpdateManyAndReturnArgs>(args: SelectSubset<T, orderstatusUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Orderstatus.
     * @param {orderstatusUpsertArgs} args - Arguments to update or create a Orderstatus.
     * @example
     * // Update or create a Orderstatus
     * const orderstatus = await prisma.orderstatus.upsert({
     *   create: {
     *     // ... data to create a Orderstatus
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Orderstatus we want to update
     *   }
     * })
     */
    upsert<T extends orderstatusUpsertArgs>(args: SelectSubset<T, orderstatusUpsertArgs<ExtArgs>>): Prisma__orderstatusClient<$Result.GetResult<Prisma.$orderstatusPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orderstatuses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orderstatusCountArgs} args - Arguments to filter Orderstatuses to count.
     * @example
     * // Count the number of Orderstatuses
     * const count = await prisma.orderstatus.count({
     *   where: {
     *     // ... the filter for the Orderstatuses we want to count
     *   }
     * })
    **/
    count<T extends orderstatusCountArgs>(
      args?: Subset<T, orderstatusCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderstatusCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Orderstatus.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderstatusAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrderstatusAggregateArgs>(args: Subset<T, OrderstatusAggregateArgs>): Prisma.PrismaPromise<GetOrderstatusAggregateType<T>>

    /**
     * Group by Orderstatus.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orderstatusGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends orderstatusGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: orderstatusGroupByArgs['orderBy'] }
        : { orderBy?: orderstatusGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, orderstatusGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderstatusGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the orderstatus model
   */
  readonly fields: orderstatusFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for orderstatus.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__orderstatusClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orders<T extends orderstatus$ordersArgs<ExtArgs> = {}>(args?: Subset<T, orderstatus$ordersArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the orderstatus model
   */
  interface orderstatusFieldRefs {
    readonly id: FieldRef<"orderstatus", 'String'>
    readonly order_id: FieldRef<"orderstatus", 'String'>
    readonly status: FieldRef<"orderstatus", 'String'>
    readonly created_at: FieldRef<"orderstatus", 'DateTime'>
    readonly updated_at: FieldRef<"orderstatus", 'DateTime'>
    readonly description: FieldRef<"orderstatus", 'String'>
  }
    

  // Custom InputTypes
  /**
   * orderstatus findUnique
   */
  export type orderstatusFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * Filter, which orderstatus to fetch.
     */
    where: orderstatusWhereUniqueInput
  }

  /**
   * orderstatus findUniqueOrThrow
   */
  export type orderstatusFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * Filter, which orderstatus to fetch.
     */
    where: orderstatusWhereUniqueInput
  }

  /**
   * orderstatus findFirst
   */
  export type orderstatusFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * Filter, which orderstatus to fetch.
     */
    where?: orderstatusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orderstatuses to fetch.
     */
    orderBy?: orderstatusOrderByWithRelationInput | orderstatusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for orderstatuses.
     */
    cursor?: orderstatusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orderstatuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orderstatuses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of orderstatuses.
     */
    distinct?: OrderstatusScalarFieldEnum | OrderstatusScalarFieldEnum[]
  }

  /**
   * orderstatus findFirstOrThrow
   */
  export type orderstatusFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * Filter, which orderstatus to fetch.
     */
    where?: orderstatusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orderstatuses to fetch.
     */
    orderBy?: orderstatusOrderByWithRelationInput | orderstatusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for orderstatuses.
     */
    cursor?: orderstatusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orderstatuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orderstatuses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of orderstatuses.
     */
    distinct?: OrderstatusScalarFieldEnum | OrderstatusScalarFieldEnum[]
  }

  /**
   * orderstatus findMany
   */
  export type orderstatusFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * Filter, which orderstatuses to fetch.
     */
    where?: orderstatusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of orderstatuses to fetch.
     */
    orderBy?: orderstatusOrderByWithRelationInput | orderstatusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing orderstatuses.
     */
    cursor?: orderstatusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` orderstatuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` orderstatuses.
     */
    skip?: number
    distinct?: OrderstatusScalarFieldEnum | OrderstatusScalarFieldEnum[]
  }

  /**
   * orderstatus create
   */
  export type orderstatusCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * The data needed to create a orderstatus.
     */
    data: XOR<orderstatusCreateInput, orderstatusUncheckedCreateInput>
  }

  /**
   * orderstatus createMany
   */
  export type orderstatusCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many orderstatuses.
     */
    data: orderstatusCreateManyInput | orderstatusCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * orderstatus createManyAndReturn
   */
  export type orderstatusCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * The data used to create many orderstatuses.
     */
    data: orderstatusCreateManyInput | orderstatusCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * orderstatus update
   */
  export type orderstatusUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * The data needed to update a orderstatus.
     */
    data: XOR<orderstatusUpdateInput, orderstatusUncheckedUpdateInput>
    /**
     * Choose, which orderstatus to update.
     */
    where: orderstatusWhereUniqueInput
  }

  /**
   * orderstatus updateMany
   */
  export type orderstatusUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update orderstatuses.
     */
    data: XOR<orderstatusUpdateManyMutationInput, orderstatusUncheckedUpdateManyInput>
    /**
     * Filter which orderstatuses to update
     */
    where?: orderstatusWhereInput
    /**
     * Limit how many orderstatuses to update.
     */
    limit?: number
  }

  /**
   * orderstatus updateManyAndReturn
   */
  export type orderstatusUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * The data used to update orderstatuses.
     */
    data: XOR<orderstatusUpdateManyMutationInput, orderstatusUncheckedUpdateManyInput>
    /**
     * Filter which orderstatuses to update
     */
    where?: orderstatusWhereInput
    /**
     * Limit how many orderstatuses to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * orderstatus upsert
   */
  export type orderstatusUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * The filter to search for the orderstatus to update in case it exists.
     */
    where: orderstatusWhereUniqueInput
    /**
     * In case the orderstatus found by the `where` argument doesn't exist, create a new orderstatus with this data.
     */
    create: XOR<orderstatusCreateInput, orderstatusUncheckedCreateInput>
    /**
     * In case the orderstatus was found with the provided `where` argument, update it with this data.
     */
    update: XOR<orderstatusUpdateInput, orderstatusUncheckedUpdateInput>
  }

  /**
   * orderstatus delete
   */
  export type orderstatusDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
    /**
     * Filter which orderstatus to delete.
     */
    where: orderstatusWhereUniqueInput
  }

  /**
   * orderstatus deleteMany
   */
  export type orderstatusDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which orderstatuses to delete
     */
    where?: orderstatusWhereInput
    /**
     * Limit how many orderstatuses to delete.
     */
    limit?: number
  }

  /**
   * orderstatus.orders
   */
  export type orderstatus$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    where?: ordersWhereInput
  }

  /**
   * orderstatus without action
   */
  export type orderstatusDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orderstatus
     */
    select?: orderstatusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orderstatus
     */
    omit?: orderstatusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: orderstatusInclude<ExtArgs> | null
  }


  /**
   * Model otps
   */

  export type AggregateOtps = {
    _count: OtpsCountAggregateOutputType | null
    _avg: OtpsAvgAggregateOutputType | null
    _sum: OtpsSumAggregateOutputType | null
    _min: OtpsMinAggregateOutputType | null
    _max: OtpsMaxAggregateOutputType | null
  }

  export type OtpsAvgAggregateOutputType = {
    id: number | null
  }

  export type OtpsSumAggregateOutputType = {
    id: bigint | null
  }

  export type OtpsMinAggregateOutputType = {
    id: bigint | null
    phone: string | null
    otp: string | null
    expires_at: Date | null
    created_at: Date | null
    used: boolean | null
  }

  export type OtpsMaxAggregateOutputType = {
    id: bigint | null
    phone: string | null
    otp: string | null
    expires_at: Date | null
    created_at: Date | null
    used: boolean | null
  }

  export type OtpsCountAggregateOutputType = {
    id: number
    phone: number
    otp: number
    expires_at: number
    created_at: number
    used: number
    _all: number
  }


  export type OtpsAvgAggregateInputType = {
    id?: true
  }

  export type OtpsSumAggregateInputType = {
    id?: true
  }

  export type OtpsMinAggregateInputType = {
    id?: true
    phone?: true
    otp?: true
    expires_at?: true
    created_at?: true
    used?: true
  }

  export type OtpsMaxAggregateInputType = {
    id?: true
    phone?: true
    otp?: true
    expires_at?: true
    created_at?: true
    used?: true
  }

  export type OtpsCountAggregateInputType = {
    id?: true
    phone?: true
    otp?: true
    expires_at?: true
    created_at?: true
    used?: true
    _all?: true
  }

  export type OtpsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which otps to aggregate.
     */
    where?: otpsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of otps to fetch.
     */
    orderBy?: otpsOrderByWithRelationInput | otpsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: otpsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` otps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` otps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned otps
    **/
    _count?: true | OtpsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OtpsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OtpsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OtpsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OtpsMaxAggregateInputType
  }

  export type GetOtpsAggregateType<T extends OtpsAggregateArgs> = {
        [P in keyof T & keyof AggregateOtps]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOtps[P]>
      : GetScalarType<T[P], AggregateOtps[P]>
  }




  export type otpsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: otpsWhereInput
    orderBy?: otpsOrderByWithAggregationInput | otpsOrderByWithAggregationInput[]
    by: OtpsScalarFieldEnum[] | OtpsScalarFieldEnum
    having?: otpsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OtpsCountAggregateInputType | true
    _avg?: OtpsAvgAggregateInputType
    _sum?: OtpsSumAggregateInputType
    _min?: OtpsMinAggregateInputType
    _max?: OtpsMaxAggregateInputType
  }

  export type OtpsGroupByOutputType = {
    id: bigint
    phone: string
    otp: string
    expires_at: Date
    created_at: Date
    used: boolean | null
    _count: OtpsCountAggregateOutputType | null
    _avg: OtpsAvgAggregateOutputType | null
    _sum: OtpsSumAggregateOutputType | null
    _min: OtpsMinAggregateOutputType | null
    _max: OtpsMaxAggregateOutputType | null
  }

  type GetOtpsGroupByPayload<T extends otpsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OtpsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OtpsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OtpsGroupByOutputType[P]>
            : GetScalarType<T[P], OtpsGroupByOutputType[P]>
        }
      >
    >


  export type otpsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    phone?: boolean
    otp?: boolean
    expires_at?: boolean
    created_at?: boolean
    used?: boolean
  }, ExtArgs["result"]["otps"]>

  export type otpsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    phone?: boolean
    otp?: boolean
    expires_at?: boolean
    created_at?: boolean
    used?: boolean
  }, ExtArgs["result"]["otps"]>

  export type otpsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    phone?: boolean
    otp?: boolean
    expires_at?: boolean
    created_at?: boolean
    used?: boolean
  }, ExtArgs["result"]["otps"]>

  export type otpsSelectScalar = {
    id?: boolean
    phone?: boolean
    otp?: boolean
    expires_at?: boolean
    created_at?: boolean
    used?: boolean
  }

  export type otpsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "phone" | "otp" | "expires_at" | "created_at" | "used", ExtArgs["result"]["otps"]>

  export type $otpsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "otps"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      phone: string
      otp: string
      expires_at: Date
      created_at: Date
      used: boolean | null
    }, ExtArgs["result"]["otps"]>
    composites: {}
  }

  type otpsGetPayload<S extends boolean | null | undefined | otpsDefaultArgs> = $Result.GetResult<Prisma.$otpsPayload, S>

  type otpsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<otpsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OtpsCountAggregateInputType | true
    }

  export interface otpsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['otps'], meta: { name: 'otps' } }
    /**
     * Find zero or one Otps that matches the filter.
     * @param {otpsFindUniqueArgs} args - Arguments to find a Otps
     * @example
     * // Get one Otps
     * const otps = await prisma.otps.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends otpsFindUniqueArgs>(args: SelectSubset<T, otpsFindUniqueArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Otps that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {otpsFindUniqueOrThrowArgs} args - Arguments to find a Otps
     * @example
     * // Get one Otps
     * const otps = await prisma.otps.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends otpsFindUniqueOrThrowArgs>(args: SelectSubset<T, otpsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Otps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {otpsFindFirstArgs} args - Arguments to find a Otps
     * @example
     * // Get one Otps
     * const otps = await prisma.otps.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends otpsFindFirstArgs>(args?: SelectSubset<T, otpsFindFirstArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Otps that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {otpsFindFirstOrThrowArgs} args - Arguments to find a Otps
     * @example
     * // Get one Otps
     * const otps = await prisma.otps.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends otpsFindFirstOrThrowArgs>(args?: SelectSubset<T, otpsFindFirstOrThrowArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Otps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {otpsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Otps
     * const otps = await prisma.otps.findMany()
     * 
     * // Get first 10 Otps
     * const otps = await prisma.otps.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const otpsWithIdOnly = await prisma.otps.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends otpsFindManyArgs>(args?: SelectSubset<T, otpsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Otps.
     * @param {otpsCreateArgs} args - Arguments to create a Otps.
     * @example
     * // Create one Otps
     * const Otps = await prisma.otps.create({
     *   data: {
     *     // ... data to create a Otps
     *   }
     * })
     * 
     */
    create<T extends otpsCreateArgs>(args: SelectSubset<T, otpsCreateArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Otps.
     * @param {otpsCreateManyArgs} args - Arguments to create many Otps.
     * @example
     * // Create many Otps
     * const otps = await prisma.otps.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends otpsCreateManyArgs>(args?: SelectSubset<T, otpsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Otps and returns the data saved in the database.
     * @param {otpsCreateManyAndReturnArgs} args - Arguments to create many Otps.
     * @example
     * // Create many Otps
     * const otps = await prisma.otps.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Otps and only return the `id`
     * const otpsWithIdOnly = await prisma.otps.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends otpsCreateManyAndReturnArgs>(args?: SelectSubset<T, otpsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Otps.
     * @param {otpsDeleteArgs} args - Arguments to delete one Otps.
     * @example
     * // Delete one Otps
     * const Otps = await prisma.otps.delete({
     *   where: {
     *     // ... filter to delete one Otps
     *   }
     * })
     * 
     */
    delete<T extends otpsDeleteArgs>(args: SelectSubset<T, otpsDeleteArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Otps.
     * @param {otpsUpdateArgs} args - Arguments to update one Otps.
     * @example
     * // Update one Otps
     * const otps = await prisma.otps.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends otpsUpdateArgs>(args: SelectSubset<T, otpsUpdateArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Otps.
     * @param {otpsDeleteManyArgs} args - Arguments to filter Otps to delete.
     * @example
     * // Delete a few Otps
     * const { count } = await prisma.otps.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends otpsDeleteManyArgs>(args?: SelectSubset<T, otpsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Otps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {otpsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Otps
     * const otps = await prisma.otps.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends otpsUpdateManyArgs>(args: SelectSubset<T, otpsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Otps and returns the data updated in the database.
     * @param {otpsUpdateManyAndReturnArgs} args - Arguments to update many Otps.
     * @example
     * // Update many Otps
     * const otps = await prisma.otps.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Otps and only return the `id`
     * const otpsWithIdOnly = await prisma.otps.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends otpsUpdateManyAndReturnArgs>(args: SelectSubset<T, otpsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Otps.
     * @param {otpsUpsertArgs} args - Arguments to update or create a Otps.
     * @example
     * // Update or create a Otps
     * const otps = await prisma.otps.upsert({
     *   create: {
     *     // ... data to create a Otps
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Otps we want to update
     *   }
     * })
     */
    upsert<T extends otpsUpsertArgs>(args: SelectSubset<T, otpsUpsertArgs<ExtArgs>>): Prisma__otpsClient<$Result.GetResult<Prisma.$otpsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Otps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {otpsCountArgs} args - Arguments to filter Otps to count.
     * @example
     * // Count the number of Otps
     * const count = await prisma.otps.count({
     *   where: {
     *     // ... the filter for the Otps we want to count
     *   }
     * })
    **/
    count<T extends otpsCountArgs>(
      args?: Subset<T, otpsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OtpsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Otps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OtpsAggregateArgs>(args: Subset<T, OtpsAggregateArgs>): Prisma.PrismaPromise<GetOtpsAggregateType<T>>

    /**
     * Group by Otps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {otpsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends otpsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: otpsGroupByArgs['orderBy'] }
        : { orderBy?: otpsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, otpsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOtpsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the otps model
   */
  readonly fields: otpsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for otps.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__otpsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the otps model
   */
  interface otpsFieldRefs {
    readonly id: FieldRef<"otps", 'BigInt'>
    readonly phone: FieldRef<"otps", 'String'>
    readonly otp: FieldRef<"otps", 'String'>
    readonly expires_at: FieldRef<"otps", 'DateTime'>
    readonly created_at: FieldRef<"otps", 'DateTime'>
    readonly used: FieldRef<"otps", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * otps findUnique
   */
  export type otpsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * Filter, which otps to fetch.
     */
    where: otpsWhereUniqueInput
  }

  /**
   * otps findUniqueOrThrow
   */
  export type otpsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * Filter, which otps to fetch.
     */
    where: otpsWhereUniqueInput
  }

  /**
   * otps findFirst
   */
  export type otpsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * Filter, which otps to fetch.
     */
    where?: otpsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of otps to fetch.
     */
    orderBy?: otpsOrderByWithRelationInput | otpsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for otps.
     */
    cursor?: otpsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` otps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` otps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of otps.
     */
    distinct?: OtpsScalarFieldEnum | OtpsScalarFieldEnum[]
  }

  /**
   * otps findFirstOrThrow
   */
  export type otpsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * Filter, which otps to fetch.
     */
    where?: otpsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of otps to fetch.
     */
    orderBy?: otpsOrderByWithRelationInput | otpsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for otps.
     */
    cursor?: otpsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` otps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` otps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of otps.
     */
    distinct?: OtpsScalarFieldEnum | OtpsScalarFieldEnum[]
  }

  /**
   * otps findMany
   */
  export type otpsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * Filter, which otps to fetch.
     */
    where?: otpsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of otps to fetch.
     */
    orderBy?: otpsOrderByWithRelationInput | otpsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing otps.
     */
    cursor?: otpsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` otps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` otps.
     */
    skip?: number
    distinct?: OtpsScalarFieldEnum | OtpsScalarFieldEnum[]
  }

  /**
   * otps create
   */
  export type otpsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * The data needed to create a otps.
     */
    data: XOR<otpsCreateInput, otpsUncheckedCreateInput>
  }

  /**
   * otps createMany
   */
  export type otpsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many otps.
     */
    data: otpsCreateManyInput | otpsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * otps createManyAndReturn
   */
  export type otpsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * The data used to create many otps.
     */
    data: otpsCreateManyInput | otpsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * otps update
   */
  export type otpsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * The data needed to update a otps.
     */
    data: XOR<otpsUpdateInput, otpsUncheckedUpdateInput>
    /**
     * Choose, which otps to update.
     */
    where: otpsWhereUniqueInput
  }

  /**
   * otps updateMany
   */
  export type otpsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update otps.
     */
    data: XOR<otpsUpdateManyMutationInput, otpsUncheckedUpdateManyInput>
    /**
     * Filter which otps to update
     */
    where?: otpsWhereInput
    /**
     * Limit how many otps to update.
     */
    limit?: number
  }

  /**
   * otps updateManyAndReturn
   */
  export type otpsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * The data used to update otps.
     */
    data: XOR<otpsUpdateManyMutationInput, otpsUncheckedUpdateManyInput>
    /**
     * Filter which otps to update
     */
    where?: otpsWhereInput
    /**
     * Limit how many otps to update.
     */
    limit?: number
  }

  /**
   * otps upsert
   */
  export type otpsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * The filter to search for the otps to update in case it exists.
     */
    where: otpsWhereUniqueInput
    /**
     * In case the otps found by the `where` argument doesn't exist, create a new otps with this data.
     */
    create: XOR<otpsCreateInput, otpsUncheckedCreateInput>
    /**
     * In case the otps was found with the provided `where` argument, update it with this data.
     */
    update: XOR<otpsUpdateInput, otpsUncheckedUpdateInput>
  }

  /**
   * otps delete
   */
  export type otpsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
    /**
     * Filter which otps to delete.
     */
    where: otpsWhereUniqueInput
  }

  /**
   * otps deleteMany
   */
  export type otpsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which otps to delete
     */
    where?: otpsWhereInput
    /**
     * Limit how many otps to delete.
     */
    limit?: number
  }

  /**
   * otps without action
   */
  export type otpsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the otps
     */
    select?: otpsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the otps
     */
    omit?: otpsOmit<ExtArgs> | null
  }


  /**
   * Model profiles
   */

  export type AggregateProfiles = {
    _count: ProfilesCountAggregateOutputType | null
    _min: ProfilesMinAggregateOutputType | null
    _max: ProfilesMaxAggregateOutputType | null
  }

  export type ProfilesMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    full_name: string | null
    avatar_url: string | null
    role: string | null
    phone: string | null
    password: string | null
  }

  export type ProfilesMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    full_name: string | null
    avatar_url: string | null
    role: string | null
    phone: string | null
    password: string | null
  }

  export type ProfilesCountAggregateOutputType = {
    id: number
    created_at: number
    full_name: number
    avatar_url: number
    role: number
    phone: number
    password: number
    _all: number
  }


  export type ProfilesMinAggregateInputType = {
    id?: true
    created_at?: true
    full_name?: true
    avatar_url?: true
    role?: true
    phone?: true
    password?: true
  }

  export type ProfilesMaxAggregateInputType = {
    id?: true
    created_at?: true
    full_name?: true
    avatar_url?: true
    role?: true
    phone?: true
    password?: true
  }

  export type ProfilesCountAggregateInputType = {
    id?: true
    created_at?: true
    full_name?: true
    avatar_url?: true
    role?: true
    phone?: true
    password?: true
    _all?: true
  }

  export type ProfilesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which profiles to aggregate.
     */
    where?: profilesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profiles to fetch.
     */
    orderBy?: profilesOrderByWithRelationInput | profilesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: profilesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned profiles
    **/
    _count?: true | ProfilesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProfilesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProfilesMaxAggregateInputType
  }

  export type GetProfilesAggregateType<T extends ProfilesAggregateArgs> = {
        [P in keyof T & keyof AggregateProfiles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProfiles[P]>
      : GetScalarType<T[P], AggregateProfiles[P]>
  }




  export type profilesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: profilesWhereInput
    orderBy?: profilesOrderByWithAggregationInput | profilesOrderByWithAggregationInput[]
    by: ProfilesScalarFieldEnum[] | ProfilesScalarFieldEnum
    having?: profilesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProfilesCountAggregateInputType | true
    _min?: ProfilesMinAggregateInputType
    _max?: ProfilesMaxAggregateInputType
  }

  export type ProfilesGroupByOutputType = {
    id: string
    created_at: Date | null
    full_name: string | null
    avatar_url: string | null
    role: string | null
    phone: string | null
    password: string | null
    _count: ProfilesCountAggregateOutputType | null
    _min: ProfilesMinAggregateOutputType | null
    _max: ProfilesMaxAggregateOutputType | null
  }

  type GetProfilesGroupByPayload<T extends profilesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProfilesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProfilesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProfilesGroupByOutputType[P]>
            : GetScalarType<T[P], ProfilesGroupByOutputType[P]>
        }
      >
    >


  export type profilesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    full_name?: boolean
    avatar_url?: boolean
    role?: boolean
    phone?: boolean
    password?: boolean
    orders?: boolean | profiles$ordersArgs<ExtArgs>
    cashTransactions?: boolean | profiles$cashTransactionsArgs<ExtArgs>
    _count?: boolean | ProfilesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profiles"]>

  export type profilesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    full_name?: boolean
    avatar_url?: boolean
    role?: boolean
    phone?: boolean
    password?: boolean
  }, ExtArgs["result"]["profiles"]>

  export type profilesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    full_name?: boolean
    avatar_url?: boolean
    role?: boolean
    phone?: boolean
    password?: boolean
  }, ExtArgs["result"]["profiles"]>

  export type profilesSelectScalar = {
    id?: boolean
    created_at?: boolean
    full_name?: boolean
    avatar_url?: boolean
    role?: boolean
    phone?: boolean
    password?: boolean
  }

  export type profilesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "full_name" | "avatar_url" | "role" | "phone" | "password", ExtArgs["result"]["profiles"]>
  export type profilesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | profiles$ordersArgs<ExtArgs>
    cashTransactions?: boolean | profiles$cashTransactionsArgs<ExtArgs>
    _count?: boolean | ProfilesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type profilesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type profilesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $profilesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "profiles"
    objects: {
      orders: Prisma.$ordersPayload<ExtArgs>[]
      cashTransactions: Prisma.$CashTransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date | null
      full_name: string | null
      avatar_url: string | null
      role: string | null
      phone: string | null
      password: string | null
    }, ExtArgs["result"]["profiles"]>
    composites: {}
  }

  type profilesGetPayload<S extends boolean | null | undefined | profilesDefaultArgs> = $Result.GetResult<Prisma.$profilesPayload, S>

  type profilesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<profilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProfilesCountAggregateInputType | true
    }

  export interface profilesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['profiles'], meta: { name: 'profiles' } }
    /**
     * Find zero or one Profiles that matches the filter.
     * @param {profilesFindUniqueArgs} args - Arguments to find a Profiles
     * @example
     * // Get one Profiles
     * const profiles = await prisma.profiles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends profilesFindUniqueArgs>(args: SelectSubset<T, profilesFindUniqueArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Profiles that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {profilesFindUniqueOrThrowArgs} args - Arguments to find a Profiles
     * @example
     * // Get one Profiles
     * const profiles = await prisma.profiles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends profilesFindUniqueOrThrowArgs>(args: SelectSubset<T, profilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profilesFindFirstArgs} args - Arguments to find a Profiles
     * @example
     * // Get one Profiles
     * const profiles = await prisma.profiles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends profilesFindFirstArgs>(args?: SelectSubset<T, profilesFindFirstArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profiles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profilesFindFirstOrThrowArgs} args - Arguments to find a Profiles
     * @example
     * // Get one Profiles
     * const profiles = await prisma.profiles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends profilesFindFirstOrThrowArgs>(args?: SelectSubset<T, profilesFindFirstOrThrowArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Profiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profilesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Profiles
     * const profiles = await prisma.profiles.findMany()
     * 
     * // Get first 10 Profiles
     * const profiles = await prisma.profiles.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const profilesWithIdOnly = await prisma.profiles.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends profilesFindManyArgs>(args?: SelectSubset<T, profilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Profiles.
     * @param {profilesCreateArgs} args - Arguments to create a Profiles.
     * @example
     * // Create one Profiles
     * const Profiles = await prisma.profiles.create({
     *   data: {
     *     // ... data to create a Profiles
     *   }
     * })
     * 
     */
    create<T extends profilesCreateArgs>(args: SelectSubset<T, profilesCreateArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Profiles.
     * @param {profilesCreateManyArgs} args - Arguments to create many Profiles.
     * @example
     * // Create many Profiles
     * const profiles = await prisma.profiles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends profilesCreateManyArgs>(args?: SelectSubset<T, profilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Profiles and returns the data saved in the database.
     * @param {profilesCreateManyAndReturnArgs} args - Arguments to create many Profiles.
     * @example
     * // Create many Profiles
     * const profiles = await prisma.profiles.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Profiles and only return the `id`
     * const profilesWithIdOnly = await prisma.profiles.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends profilesCreateManyAndReturnArgs>(args?: SelectSubset<T, profilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Profiles.
     * @param {profilesDeleteArgs} args - Arguments to delete one Profiles.
     * @example
     * // Delete one Profiles
     * const Profiles = await prisma.profiles.delete({
     *   where: {
     *     // ... filter to delete one Profiles
     *   }
     * })
     * 
     */
    delete<T extends profilesDeleteArgs>(args: SelectSubset<T, profilesDeleteArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Profiles.
     * @param {profilesUpdateArgs} args - Arguments to update one Profiles.
     * @example
     * // Update one Profiles
     * const profiles = await prisma.profiles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends profilesUpdateArgs>(args: SelectSubset<T, profilesUpdateArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Profiles.
     * @param {profilesDeleteManyArgs} args - Arguments to filter Profiles to delete.
     * @example
     * // Delete a few Profiles
     * const { count } = await prisma.profiles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends profilesDeleteManyArgs>(args?: SelectSubset<T, profilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profilesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Profiles
     * const profiles = await prisma.profiles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends profilesUpdateManyArgs>(args: SelectSubset<T, profilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profiles and returns the data updated in the database.
     * @param {profilesUpdateManyAndReturnArgs} args - Arguments to update many Profiles.
     * @example
     * // Update many Profiles
     * const profiles = await prisma.profiles.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Profiles and only return the `id`
     * const profilesWithIdOnly = await prisma.profiles.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends profilesUpdateManyAndReturnArgs>(args: SelectSubset<T, profilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Profiles.
     * @param {profilesUpsertArgs} args - Arguments to update or create a Profiles.
     * @example
     * // Update or create a Profiles
     * const profiles = await prisma.profiles.upsert({
     *   create: {
     *     // ... data to create a Profiles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Profiles we want to update
     *   }
     * })
     */
    upsert<T extends profilesUpsertArgs>(args: SelectSubset<T, profilesUpsertArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profilesCountArgs} args - Arguments to filter Profiles to count.
     * @example
     * // Count the number of Profiles
     * const count = await prisma.profiles.count({
     *   where: {
     *     // ... the filter for the Profiles we want to count
     *   }
     * })
    **/
    count<T extends profilesCountArgs>(
      args?: Subset<T, profilesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProfilesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfilesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProfilesAggregateArgs>(args: Subset<T, ProfilesAggregateArgs>): Prisma.PrismaPromise<GetProfilesAggregateType<T>>

    /**
     * Group by Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profilesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends profilesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: profilesGroupByArgs['orderBy'] }
        : { orderBy?: profilesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, profilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProfilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the profiles model
   */
  readonly fields: profilesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for profiles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__profilesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orders<T extends profiles$ordersArgs<ExtArgs> = {}>(args?: Subset<T, profiles$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cashTransactions<T extends profiles$cashTransactionsArgs<ExtArgs> = {}>(args?: Subset<T, profiles$cashTransactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the profiles model
   */
  interface profilesFieldRefs {
    readonly id: FieldRef<"profiles", 'String'>
    readonly created_at: FieldRef<"profiles", 'DateTime'>
    readonly full_name: FieldRef<"profiles", 'String'>
    readonly avatar_url: FieldRef<"profiles", 'String'>
    readonly role: FieldRef<"profiles", 'String'>
    readonly phone: FieldRef<"profiles", 'String'>
    readonly password: FieldRef<"profiles", 'String'>
  }
    

  // Custom InputTypes
  /**
   * profiles findUnique
   */
  export type profilesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * Filter, which profiles to fetch.
     */
    where: profilesWhereUniqueInput
  }

  /**
   * profiles findUniqueOrThrow
   */
  export type profilesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * Filter, which profiles to fetch.
     */
    where: profilesWhereUniqueInput
  }

  /**
   * profiles findFirst
   */
  export type profilesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * Filter, which profiles to fetch.
     */
    where?: profilesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profiles to fetch.
     */
    orderBy?: profilesOrderByWithRelationInput | profilesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for profiles.
     */
    cursor?: profilesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of profiles.
     */
    distinct?: ProfilesScalarFieldEnum | ProfilesScalarFieldEnum[]
  }

  /**
   * profiles findFirstOrThrow
   */
  export type profilesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * Filter, which profiles to fetch.
     */
    where?: profilesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profiles to fetch.
     */
    orderBy?: profilesOrderByWithRelationInput | profilesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for profiles.
     */
    cursor?: profilesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of profiles.
     */
    distinct?: ProfilesScalarFieldEnum | ProfilesScalarFieldEnum[]
  }

  /**
   * profiles findMany
   */
  export type profilesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * Filter, which profiles to fetch.
     */
    where?: profilesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profiles to fetch.
     */
    orderBy?: profilesOrderByWithRelationInput | profilesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing profiles.
     */
    cursor?: profilesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profiles.
     */
    skip?: number
    distinct?: ProfilesScalarFieldEnum | ProfilesScalarFieldEnum[]
  }

  /**
   * profiles create
   */
  export type profilesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * The data needed to create a profiles.
     */
    data?: XOR<profilesCreateInput, profilesUncheckedCreateInput>
  }

  /**
   * profiles createMany
   */
  export type profilesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many profiles.
     */
    data: profilesCreateManyInput | profilesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * profiles createManyAndReturn
   */
  export type profilesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * The data used to create many profiles.
     */
    data: profilesCreateManyInput | profilesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * profiles update
   */
  export type profilesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * The data needed to update a profiles.
     */
    data: XOR<profilesUpdateInput, profilesUncheckedUpdateInput>
    /**
     * Choose, which profiles to update.
     */
    where: profilesWhereUniqueInput
  }

  /**
   * profiles updateMany
   */
  export type profilesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update profiles.
     */
    data: XOR<profilesUpdateManyMutationInput, profilesUncheckedUpdateManyInput>
    /**
     * Filter which profiles to update
     */
    where?: profilesWhereInput
    /**
     * Limit how many profiles to update.
     */
    limit?: number
  }

  /**
   * profiles updateManyAndReturn
   */
  export type profilesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * The data used to update profiles.
     */
    data: XOR<profilesUpdateManyMutationInput, profilesUncheckedUpdateManyInput>
    /**
     * Filter which profiles to update
     */
    where?: profilesWhereInput
    /**
     * Limit how many profiles to update.
     */
    limit?: number
  }

  /**
   * profiles upsert
   */
  export type profilesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * The filter to search for the profiles to update in case it exists.
     */
    where: profilesWhereUniqueInput
    /**
     * In case the profiles found by the `where` argument doesn't exist, create a new profiles with this data.
     */
    create: XOR<profilesCreateInput, profilesUncheckedCreateInput>
    /**
     * In case the profiles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<profilesUpdateInput, profilesUncheckedUpdateInput>
  }

  /**
   * profiles delete
   */
  export type profilesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
    /**
     * Filter which profiles to delete.
     */
    where: profilesWhereUniqueInput
  }

  /**
   * profiles deleteMany
   */
  export type profilesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which profiles to delete
     */
    where?: profilesWhereInput
    /**
     * Limit how many profiles to delete.
     */
    limit?: number
  }

  /**
   * profiles.orders
   */
  export type profiles$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    where?: ordersWhereInput
    orderBy?: ordersOrderByWithRelationInput | ordersOrderByWithRelationInput[]
    cursor?: ordersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * profiles.cashTransactions
   */
  export type profiles$cashTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    where?: CashTransactionWhereInput
    orderBy?: CashTransactionOrderByWithRelationInput | CashTransactionOrderByWithRelationInput[]
    cursor?: CashTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CashTransactionScalarFieldEnum | CashTransactionScalarFieldEnum[]
  }

  /**
   * profiles without action
   */
  export type profilesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profiles
     */
    select?: profilesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profiles
     */
    omit?: profilesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profilesInclude<ExtArgs> | null
  }


  /**
   * Model Zone
   */

  export type AggregateZone = {
    _count: ZoneCountAggregateOutputType | null
    _avg: ZoneAvgAggregateOutputType | null
    _sum: ZoneSumAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  export type ZoneAvgAggregateOutputType = {
    id: number | null
  }

  export type ZoneSumAggregateOutputType = {
    id: number | null
  }

  export type ZoneMinAggregateOutputType = {
    id: number | null
    name: string | null
    partner: string | null
  }

  export type ZoneMaxAggregateOutputType = {
    id: number | null
    name: string | null
    partner: string | null
  }

  export type ZoneCountAggregateOutputType = {
    id: number
    name: number
    partner: number
    _all: number
  }


  export type ZoneAvgAggregateInputType = {
    id?: true
  }

  export type ZoneSumAggregateInputType = {
    id?: true
  }

  export type ZoneMinAggregateInputType = {
    id?: true
    name?: true
    partner?: true
  }

  export type ZoneMaxAggregateInputType = {
    id?: true
    name?: true
    partner?: true
  }

  export type ZoneCountAggregateInputType = {
    id?: true
    name?: true
    partner?: true
    _all?: true
  }

  export type ZoneAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zone to aggregate.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Zones
    **/
    _count?: true | ZoneCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ZoneAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ZoneSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ZoneMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ZoneMaxAggregateInputType
  }

  export type GetZoneAggregateType<T extends ZoneAggregateArgs> = {
        [P in keyof T & keyof AggregateZone]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateZone[P]>
      : GetScalarType<T[P], AggregateZone[P]>
  }




  export type ZoneGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ZoneWhereInput
    orderBy?: ZoneOrderByWithAggregationInput | ZoneOrderByWithAggregationInput[]
    by: ZoneScalarFieldEnum[] | ZoneScalarFieldEnum
    having?: ZoneScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ZoneCountAggregateInputType | true
    _avg?: ZoneAvgAggregateInputType
    _sum?: ZoneSumAggregateInputType
    _min?: ZoneMinAggregateInputType
    _max?: ZoneMaxAggregateInputType
  }

  export type ZoneGroupByOutputType = {
    id: number
    name: string
    partner: string
    _count: ZoneCountAggregateOutputType | null
    _avg: ZoneAvgAggregateOutputType | null
    _sum: ZoneSumAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  type GetZoneGroupByPayload<T extends ZoneGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ZoneGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ZoneGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ZoneGroupByOutputType[P]>
            : GetScalarType<T[P], ZoneGroupByOutputType[P]>
        }
      >
    >


  export type ZoneSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    partner?: boolean
    pincodes?: boolean | Zone$pincodesArgs<ExtArgs>
    deliveryOrders?: boolean | Zone$deliveryOrdersArgs<ExtArgs>
    pickupOrders?: boolean | Zone$pickupOrdersArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    partner?: boolean
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    partner?: boolean
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectScalar = {
    id?: boolean
    name?: boolean
    partner?: boolean
  }

  export type ZoneOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "partner", ExtArgs["result"]["zone"]>
  export type ZoneInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pincodes?: boolean | Zone$pincodesArgs<ExtArgs>
    deliveryOrders?: boolean | Zone$deliveryOrdersArgs<ExtArgs>
    pickupOrders?: boolean | Zone$pickupOrdersArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ZoneIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ZoneIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ZonePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Zone"
    objects: {
      pincodes: Prisma.$PincodePayload<ExtArgs>[]
      deliveryOrders: Prisma.$ordersPayload<ExtArgs>[]
      pickupOrders: Prisma.$ordersPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      partner: string
    }, ExtArgs["result"]["zone"]>
    composites: {}
  }

  type ZoneGetPayload<S extends boolean | null | undefined | ZoneDefaultArgs> = $Result.GetResult<Prisma.$ZonePayload, S>

  type ZoneCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ZoneFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ZoneCountAggregateInputType | true
    }

  export interface ZoneDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Zone'], meta: { name: 'Zone' } }
    /**
     * Find zero or one Zone that matches the filter.
     * @param {ZoneFindUniqueArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ZoneFindUniqueArgs>(args: SelectSubset<T, ZoneFindUniqueArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Zone that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ZoneFindUniqueOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ZoneFindUniqueOrThrowArgs>(args: SelectSubset<T, ZoneFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Zone that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ZoneFindFirstArgs>(args?: SelectSubset<T, ZoneFindFirstArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Zone that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ZoneFindFirstOrThrowArgs>(args?: SelectSubset<T, ZoneFindFirstOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Zones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Zones
     * const zones = await prisma.zone.findMany()
     * 
     * // Get first 10 Zones
     * const zones = await prisma.zone.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const zoneWithIdOnly = await prisma.zone.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ZoneFindManyArgs>(args?: SelectSubset<T, ZoneFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Zone.
     * @param {ZoneCreateArgs} args - Arguments to create a Zone.
     * @example
     * // Create one Zone
     * const Zone = await prisma.zone.create({
     *   data: {
     *     // ... data to create a Zone
     *   }
     * })
     * 
     */
    create<T extends ZoneCreateArgs>(args: SelectSubset<T, ZoneCreateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Zones.
     * @param {ZoneCreateManyArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ZoneCreateManyArgs>(args?: SelectSubset<T, ZoneCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Zones and returns the data saved in the database.
     * @param {ZoneCreateManyAndReturnArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Zones and only return the `id`
     * const zoneWithIdOnly = await prisma.zone.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ZoneCreateManyAndReturnArgs>(args?: SelectSubset<T, ZoneCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Zone.
     * @param {ZoneDeleteArgs} args - Arguments to delete one Zone.
     * @example
     * // Delete one Zone
     * const Zone = await prisma.zone.delete({
     *   where: {
     *     // ... filter to delete one Zone
     *   }
     * })
     * 
     */
    delete<T extends ZoneDeleteArgs>(args: SelectSubset<T, ZoneDeleteArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Zone.
     * @param {ZoneUpdateArgs} args - Arguments to update one Zone.
     * @example
     * // Update one Zone
     * const zone = await prisma.zone.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ZoneUpdateArgs>(args: SelectSubset<T, ZoneUpdateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Zones.
     * @param {ZoneDeleteManyArgs} args - Arguments to filter Zones to delete.
     * @example
     * // Delete a few Zones
     * const { count } = await prisma.zone.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ZoneDeleteManyArgs>(args?: SelectSubset<T, ZoneDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Zones
     * const zone = await prisma.zone.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ZoneUpdateManyArgs>(args: SelectSubset<T, ZoneUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Zones and returns the data updated in the database.
     * @param {ZoneUpdateManyAndReturnArgs} args - Arguments to update many Zones.
     * @example
     * // Update many Zones
     * const zone = await prisma.zone.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Zones and only return the `id`
     * const zoneWithIdOnly = await prisma.zone.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ZoneUpdateManyAndReturnArgs>(args: SelectSubset<T, ZoneUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Zone.
     * @param {ZoneUpsertArgs} args - Arguments to update or create a Zone.
     * @example
     * // Update or create a Zone
     * const zone = await prisma.zone.upsert({
     *   create: {
     *     // ... data to create a Zone
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Zone we want to update
     *   }
     * })
     */
    upsert<T extends ZoneUpsertArgs>(args: SelectSubset<T, ZoneUpsertArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneCountArgs} args - Arguments to filter Zones to count.
     * @example
     * // Count the number of Zones
     * const count = await prisma.zone.count({
     *   where: {
     *     // ... the filter for the Zones we want to count
     *   }
     * })
    **/
    count<T extends ZoneCountArgs>(
      args?: Subset<T, ZoneCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ZoneCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ZoneAggregateArgs>(args: Subset<T, ZoneAggregateArgs>): Prisma.PrismaPromise<GetZoneAggregateType<T>>

    /**
     * Group by Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ZoneGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ZoneGroupByArgs['orderBy'] }
        : { orderBy?: ZoneGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ZoneGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetZoneGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Zone model
   */
  readonly fields: ZoneFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Zone.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ZoneClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pincodes<T extends Zone$pincodesArgs<ExtArgs> = {}>(args?: Subset<T, Zone$pincodesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    deliveryOrders<T extends Zone$deliveryOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Zone$deliveryOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pickupOrders<T extends Zone$pickupOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Zone$pickupOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Zone model
   */
  interface ZoneFieldRefs {
    readonly id: FieldRef<"Zone", 'Int'>
    readonly name: FieldRef<"Zone", 'String'>
    readonly partner: FieldRef<"Zone", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Zone findUnique
   */
  export type ZoneFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findUniqueOrThrow
   */
  export type ZoneFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findFirst
   */
  export type ZoneFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findFirstOrThrow
   */
  export type ZoneFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findMany
   */
  export type ZoneFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zones to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone create
   */
  export type ZoneCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to create a Zone.
     */
    data: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
  }

  /**
   * Zone createMany
   */
  export type ZoneCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Zone createManyAndReturn
   */
  export type ZoneCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Zone update
   */
  export type ZoneUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to update a Zone.
     */
    data: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
    /**
     * Choose, which Zone to update.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone updateMany
   */
  export type ZoneUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Zones.
     */
    data: XOR<ZoneUpdateManyMutationInput, ZoneUncheckedUpdateManyInput>
    /**
     * Filter which Zones to update
     */
    where?: ZoneWhereInput
    /**
     * Limit how many Zones to update.
     */
    limit?: number
  }

  /**
   * Zone updateManyAndReturn
   */
  export type ZoneUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * The data used to update Zones.
     */
    data: XOR<ZoneUpdateManyMutationInput, ZoneUncheckedUpdateManyInput>
    /**
     * Filter which Zones to update
     */
    where?: ZoneWhereInput
    /**
     * Limit how many Zones to update.
     */
    limit?: number
  }

  /**
   * Zone upsert
   */
  export type ZoneUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The filter to search for the Zone to update in case it exists.
     */
    where: ZoneWhereUniqueInput
    /**
     * In case the Zone found by the `where` argument doesn't exist, create a new Zone with this data.
     */
    create: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
    /**
     * In case the Zone was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
  }

  /**
   * Zone delete
   */
  export type ZoneDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter which Zone to delete.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone deleteMany
   */
  export type ZoneDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zones to delete
     */
    where?: ZoneWhereInput
    /**
     * Limit how many Zones to delete.
     */
    limit?: number
  }

  /**
   * Zone.pincodes
   */
  export type Zone$pincodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    where?: PincodeWhereInput
    orderBy?: PincodeOrderByWithRelationInput | PincodeOrderByWithRelationInput[]
    cursor?: PincodeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PincodeScalarFieldEnum | PincodeScalarFieldEnum[]
  }

  /**
   * Zone.deliveryOrders
   */
  export type Zone$deliveryOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    where?: ordersWhereInput
    orderBy?: ordersOrderByWithRelationInput | ordersOrderByWithRelationInput[]
    cursor?: ordersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * Zone.pickupOrders
   */
  export type Zone$pickupOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orders
     */
    select?: ordersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the orders
     */
    omit?: ordersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ordersInclude<ExtArgs> | null
    where?: ordersWhereInput
    orderBy?: ordersOrderByWithRelationInput | ordersOrderByWithRelationInput[]
    cursor?: ordersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * Zone without action
   */
  export type ZoneDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
  }


  /**
   * Model Pincode
   */

  export type AggregatePincode = {
    _count: PincodeCountAggregateOutputType | null
    _avg: PincodeAvgAggregateOutputType | null
    _sum: PincodeSumAggregateOutputType | null
    _min: PincodeMinAggregateOutputType | null
    _max: PincodeMaxAggregateOutputType | null
  }

  export type PincodeAvgAggregateOutputType = {
    id: number | null
    zoneId: number | null
  }

  export type PincodeSumAggregateOutputType = {
    id: number | null
    zoneId: number | null
  }

  export type PincodeMinAggregateOutputType = {
    id: number | null
    code: string | null
    zoneId: number | null
  }

  export type PincodeMaxAggregateOutputType = {
    id: number | null
    code: string | null
    zoneId: number | null
  }

  export type PincodeCountAggregateOutputType = {
    id: number
    code: number
    zoneId: number
    _all: number
  }


  export type PincodeAvgAggregateInputType = {
    id?: true
    zoneId?: true
  }

  export type PincodeSumAggregateInputType = {
    id?: true
    zoneId?: true
  }

  export type PincodeMinAggregateInputType = {
    id?: true
    code?: true
    zoneId?: true
  }

  export type PincodeMaxAggregateInputType = {
    id?: true
    code?: true
    zoneId?: true
  }

  export type PincodeCountAggregateInputType = {
    id?: true
    code?: true
    zoneId?: true
    _all?: true
  }

  export type PincodeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pincode to aggregate.
     */
    where?: PincodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pincodes to fetch.
     */
    orderBy?: PincodeOrderByWithRelationInput | PincodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PincodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pincodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pincodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Pincodes
    **/
    _count?: true | PincodeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PincodeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PincodeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PincodeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PincodeMaxAggregateInputType
  }

  export type GetPincodeAggregateType<T extends PincodeAggregateArgs> = {
        [P in keyof T & keyof AggregatePincode]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePincode[P]>
      : GetScalarType<T[P], AggregatePincode[P]>
  }




  export type PincodeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PincodeWhereInput
    orderBy?: PincodeOrderByWithAggregationInput | PincodeOrderByWithAggregationInput[]
    by: PincodeScalarFieldEnum[] | PincodeScalarFieldEnum
    having?: PincodeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PincodeCountAggregateInputType | true
    _avg?: PincodeAvgAggregateInputType
    _sum?: PincodeSumAggregateInputType
    _min?: PincodeMinAggregateInputType
    _max?: PincodeMaxAggregateInputType
  }

  export type PincodeGroupByOutputType = {
    id: number
    code: string
    zoneId: number
    _count: PincodeCountAggregateOutputType | null
    _avg: PincodeAvgAggregateOutputType | null
    _sum: PincodeSumAggregateOutputType | null
    _min: PincodeMinAggregateOutputType | null
    _max: PincodeMaxAggregateOutputType | null
  }

  type GetPincodeGroupByPayload<T extends PincodeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PincodeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PincodeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PincodeGroupByOutputType[P]>
            : GetScalarType<T[P], PincodeGroupByOutputType[P]>
        }
      >
    >


  export type PincodeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    zoneId?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pincode"]>

  export type PincodeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    zoneId?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pincode"]>

  export type PincodeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    zoneId?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pincode"]>

  export type PincodeSelectScalar = {
    id?: boolean
    code?: boolean
    zoneId?: boolean
  }

  export type PincodeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "zoneId", ExtArgs["result"]["pincode"]>
  export type PincodeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }
  export type PincodeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }
  export type PincodeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }

  export type $PincodePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Pincode"
    objects: {
      zone: Prisma.$ZonePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      zoneId: number
    }, ExtArgs["result"]["pincode"]>
    composites: {}
  }

  type PincodeGetPayload<S extends boolean | null | undefined | PincodeDefaultArgs> = $Result.GetResult<Prisma.$PincodePayload, S>

  type PincodeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PincodeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PincodeCountAggregateInputType | true
    }

  export interface PincodeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Pincode'], meta: { name: 'Pincode' } }
    /**
     * Find zero or one Pincode that matches the filter.
     * @param {PincodeFindUniqueArgs} args - Arguments to find a Pincode
     * @example
     * // Get one Pincode
     * const pincode = await prisma.pincode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PincodeFindUniqueArgs>(args: SelectSubset<T, PincodeFindUniqueArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Pincode that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PincodeFindUniqueOrThrowArgs} args - Arguments to find a Pincode
     * @example
     * // Get one Pincode
     * const pincode = await prisma.pincode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PincodeFindUniqueOrThrowArgs>(args: SelectSubset<T, PincodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pincode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PincodeFindFirstArgs} args - Arguments to find a Pincode
     * @example
     * // Get one Pincode
     * const pincode = await prisma.pincode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PincodeFindFirstArgs>(args?: SelectSubset<T, PincodeFindFirstArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pincode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PincodeFindFirstOrThrowArgs} args - Arguments to find a Pincode
     * @example
     * // Get one Pincode
     * const pincode = await prisma.pincode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PincodeFindFirstOrThrowArgs>(args?: SelectSubset<T, PincodeFindFirstOrThrowArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Pincodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PincodeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pincodes
     * const pincodes = await prisma.pincode.findMany()
     * 
     * // Get first 10 Pincodes
     * const pincodes = await prisma.pincode.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pincodeWithIdOnly = await prisma.pincode.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PincodeFindManyArgs>(args?: SelectSubset<T, PincodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Pincode.
     * @param {PincodeCreateArgs} args - Arguments to create a Pincode.
     * @example
     * // Create one Pincode
     * const Pincode = await prisma.pincode.create({
     *   data: {
     *     // ... data to create a Pincode
     *   }
     * })
     * 
     */
    create<T extends PincodeCreateArgs>(args: SelectSubset<T, PincodeCreateArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Pincodes.
     * @param {PincodeCreateManyArgs} args - Arguments to create many Pincodes.
     * @example
     * // Create many Pincodes
     * const pincode = await prisma.pincode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PincodeCreateManyArgs>(args?: SelectSubset<T, PincodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Pincodes and returns the data saved in the database.
     * @param {PincodeCreateManyAndReturnArgs} args - Arguments to create many Pincodes.
     * @example
     * // Create many Pincodes
     * const pincode = await prisma.pincode.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Pincodes and only return the `id`
     * const pincodeWithIdOnly = await prisma.pincode.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PincodeCreateManyAndReturnArgs>(args?: SelectSubset<T, PincodeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Pincode.
     * @param {PincodeDeleteArgs} args - Arguments to delete one Pincode.
     * @example
     * // Delete one Pincode
     * const Pincode = await prisma.pincode.delete({
     *   where: {
     *     // ... filter to delete one Pincode
     *   }
     * })
     * 
     */
    delete<T extends PincodeDeleteArgs>(args: SelectSubset<T, PincodeDeleteArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Pincode.
     * @param {PincodeUpdateArgs} args - Arguments to update one Pincode.
     * @example
     * // Update one Pincode
     * const pincode = await prisma.pincode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PincodeUpdateArgs>(args: SelectSubset<T, PincodeUpdateArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Pincodes.
     * @param {PincodeDeleteManyArgs} args - Arguments to filter Pincodes to delete.
     * @example
     * // Delete a few Pincodes
     * const { count } = await prisma.pincode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PincodeDeleteManyArgs>(args?: SelectSubset<T, PincodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pincodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PincodeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pincodes
     * const pincode = await prisma.pincode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PincodeUpdateManyArgs>(args: SelectSubset<T, PincodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pincodes and returns the data updated in the database.
     * @param {PincodeUpdateManyAndReturnArgs} args - Arguments to update many Pincodes.
     * @example
     * // Update many Pincodes
     * const pincode = await prisma.pincode.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Pincodes and only return the `id`
     * const pincodeWithIdOnly = await prisma.pincode.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PincodeUpdateManyAndReturnArgs>(args: SelectSubset<T, PincodeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Pincode.
     * @param {PincodeUpsertArgs} args - Arguments to update or create a Pincode.
     * @example
     * // Update or create a Pincode
     * const pincode = await prisma.pincode.upsert({
     *   create: {
     *     // ... data to create a Pincode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pincode we want to update
     *   }
     * })
     */
    upsert<T extends PincodeUpsertArgs>(args: SelectSubset<T, PincodeUpsertArgs<ExtArgs>>): Prisma__PincodeClient<$Result.GetResult<Prisma.$PincodePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Pincodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PincodeCountArgs} args - Arguments to filter Pincodes to count.
     * @example
     * // Count the number of Pincodes
     * const count = await prisma.pincode.count({
     *   where: {
     *     // ... the filter for the Pincodes we want to count
     *   }
     * })
    **/
    count<T extends PincodeCountArgs>(
      args?: Subset<T, PincodeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PincodeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Pincode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PincodeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PincodeAggregateArgs>(args: Subset<T, PincodeAggregateArgs>): Prisma.PrismaPromise<GetPincodeAggregateType<T>>

    /**
     * Group by Pincode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PincodeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PincodeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PincodeGroupByArgs['orderBy'] }
        : { orderBy?: PincodeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PincodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPincodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Pincode model
   */
  readonly fields: PincodeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Pincode.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PincodeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends ZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ZoneDefaultArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Pincode model
   */
  interface PincodeFieldRefs {
    readonly id: FieldRef<"Pincode", 'Int'>
    readonly code: FieldRef<"Pincode", 'String'>
    readonly zoneId: FieldRef<"Pincode", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Pincode findUnique
   */
  export type PincodeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * Filter, which Pincode to fetch.
     */
    where: PincodeWhereUniqueInput
  }

  /**
   * Pincode findUniqueOrThrow
   */
  export type PincodeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * Filter, which Pincode to fetch.
     */
    where: PincodeWhereUniqueInput
  }

  /**
   * Pincode findFirst
   */
  export type PincodeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * Filter, which Pincode to fetch.
     */
    where?: PincodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pincodes to fetch.
     */
    orderBy?: PincodeOrderByWithRelationInput | PincodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pincodes.
     */
    cursor?: PincodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pincodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pincodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pincodes.
     */
    distinct?: PincodeScalarFieldEnum | PincodeScalarFieldEnum[]
  }

  /**
   * Pincode findFirstOrThrow
   */
  export type PincodeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * Filter, which Pincode to fetch.
     */
    where?: PincodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pincodes to fetch.
     */
    orderBy?: PincodeOrderByWithRelationInput | PincodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pincodes.
     */
    cursor?: PincodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pincodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pincodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pincodes.
     */
    distinct?: PincodeScalarFieldEnum | PincodeScalarFieldEnum[]
  }

  /**
   * Pincode findMany
   */
  export type PincodeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * Filter, which Pincodes to fetch.
     */
    where?: PincodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pincodes to fetch.
     */
    orderBy?: PincodeOrderByWithRelationInput | PincodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Pincodes.
     */
    cursor?: PincodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pincodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pincodes.
     */
    skip?: number
    distinct?: PincodeScalarFieldEnum | PincodeScalarFieldEnum[]
  }

  /**
   * Pincode create
   */
  export type PincodeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * The data needed to create a Pincode.
     */
    data: XOR<PincodeCreateInput, PincodeUncheckedCreateInput>
  }

  /**
   * Pincode createMany
   */
  export type PincodeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Pincodes.
     */
    data: PincodeCreateManyInput | PincodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Pincode createManyAndReturn
   */
  export type PincodeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * The data used to create many Pincodes.
     */
    data: PincodeCreateManyInput | PincodeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pincode update
   */
  export type PincodeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * The data needed to update a Pincode.
     */
    data: XOR<PincodeUpdateInput, PincodeUncheckedUpdateInput>
    /**
     * Choose, which Pincode to update.
     */
    where: PincodeWhereUniqueInput
  }

  /**
   * Pincode updateMany
   */
  export type PincodeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Pincodes.
     */
    data: XOR<PincodeUpdateManyMutationInput, PincodeUncheckedUpdateManyInput>
    /**
     * Filter which Pincodes to update
     */
    where?: PincodeWhereInput
    /**
     * Limit how many Pincodes to update.
     */
    limit?: number
  }

  /**
   * Pincode updateManyAndReturn
   */
  export type PincodeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * The data used to update Pincodes.
     */
    data: XOR<PincodeUpdateManyMutationInput, PincodeUncheckedUpdateManyInput>
    /**
     * Filter which Pincodes to update
     */
    where?: PincodeWhereInput
    /**
     * Limit how many Pincodes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pincode upsert
   */
  export type PincodeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * The filter to search for the Pincode to update in case it exists.
     */
    where: PincodeWhereUniqueInput
    /**
     * In case the Pincode found by the `where` argument doesn't exist, create a new Pincode with this data.
     */
    create: XOR<PincodeCreateInput, PincodeUncheckedCreateInput>
    /**
     * In case the Pincode was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PincodeUpdateInput, PincodeUncheckedUpdateInput>
  }

  /**
   * Pincode delete
   */
  export type PincodeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
    /**
     * Filter which Pincode to delete.
     */
    where: PincodeWhereUniqueInput
  }

  /**
   * Pincode deleteMany
   */
  export type PincodeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pincodes to delete
     */
    where?: PincodeWhereInput
    /**
     * Limit how many Pincodes to delete.
     */
    limit?: number
  }

  /**
   * Pincode without action
   */
  export type PincodeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pincode
     */
    select?: PincodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pincode
     */
    omit?: PincodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PincodeInclude<ExtArgs> | null
  }


  /**
   * Model CashTransaction
   */

  export type AggregateCashTransaction = {
    _count: CashTransactionCountAggregateOutputType | null
    _avg: CashTransactionAvgAggregateOutputType | null
    _sum: CashTransactionSumAggregateOutputType | null
    _min: CashTransactionMinAggregateOutputType | null
    _max: CashTransactionMaxAggregateOutputType | null
  }

  export type CashTransactionAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type CashTransactionSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type CashTransactionMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    driverId: string | null
    amount: Decimal | null
    status: $Enums.CashTransactionStatus | null
    paymentTime: Date | null
    transferTime: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type CashTransactionMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    driverId: string | null
    amount: Decimal | null
    status: $Enums.CashTransactionStatus | null
    paymentTime: Date | null
    transferTime: Date | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type CashTransactionCountAggregateOutputType = {
    id: number
    orderId: number
    driverId: number
    amount: number
    status: number
    paymentTime: number
    transferTime: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type CashTransactionAvgAggregateInputType = {
    amount?: true
  }

  export type CashTransactionSumAggregateInputType = {
    amount?: true
  }

  export type CashTransactionMinAggregateInputType = {
    id?: true
    orderId?: true
    driverId?: true
    amount?: true
    status?: true
    paymentTime?: true
    transferTime?: true
    created_at?: true
    updated_at?: true
  }

  export type CashTransactionMaxAggregateInputType = {
    id?: true
    orderId?: true
    driverId?: true
    amount?: true
    status?: true
    paymentTime?: true
    transferTime?: true
    created_at?: true
    updated_at?: true
  }

  export type CashTransactionCountAggregateInputType = {
    id?: true
    orderId?: true
    driverId?: true
    amount?: true
    status?: true
    paymentTime?: true
    transferTime?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type CashTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashTransaction to aggregate.
     */
    where?: CashTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashTransactions to fetch.
     */
    orderBy?: CashTransactionOrderByWithRelationInput | CashTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CashTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CashTransactions
    **/
    _count?: true | CashTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CashTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CashTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CashTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CashTransactionMaxAggregateInputType
  }

  export type GetCashTransactionAggregateType<T extends CashTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateCashTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCashTransaction[P]>
      : GetScalarType<T[P], AggregateCashTransaction[P]>
  }




  export type CashTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashTransactionWhereInput
    orderBy?: CashTransactionOrderByWithAggregationInput | CashTransactionOrderByWithAggregationInput[]
    by: CashTransactionScalarFieldEnum[] | CashTransactionScalarFieldEnum
    having?: CashTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CashTransactionCountAggregateInputType | true
    _avg?: CashTransactionAvgAggregateInputType
    _sum?: CashTransactionSumAggregateInputType
    _min?: CashTransactionMinAggregateInputType
    _max?: CashTransactionMaxAggregateInputType
  }

  export type CashTransactionGroupByOutputType = {
    id: string
    orderId: string
    driverId: string
    amount: Decimal
    status: $Enums.CashTransactionStatus
    paymentTime: Date | null
    transferTime: Date | null
    created_at: Date | null
    updated_at: Date | null
    _count: CashTransactionCountAggregateOutputType | null
    _avg: CashTransactionAvgAggregateOutputType | null
    _sum: CashTransactionSumAggregateOutputType | null
    _min: CashTransactionMinAggregateOutputType | null
    _max: CashTransactionMaxAggregateOutputType | null
  }

  type GetCashTransactionGroupByPayload<T extends CashTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CashTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CashTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CashTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], CashTransactionGroupByOutputType[P]>
        }
      >
    >


  export type CashTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    driverId?: boolean
    amount?: boolean
    status?: boolean
    paymentTime?: boolean
    transferTime?: boolean
    created_at?: boolean
    updated_at?: boolean
    orders?: boolean | ordersDefaultArgs<ExtArgs>
    driver?: boolean | profilesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashTransaction"]>

  export type CashTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    driverId?: boolean
    amount?: boolean
    status?: boolean
    paymentTime?: boolean
    transferTime?: boolean
    created_at?: boolean
    updated_at?: boolean
    orders?: boolean | ordersDefaultArgs<ExtArgs>
    driver?: boolean | profilesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashTransaction"]>

  export type CashTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    driverId?: boolean
    amount?: boolean
    status?: boolean
    paymentTime?: boolean
    transferTime?: boolean
    created_at?: boolean
    updated_at?: boolean
    orders?: boolean | ordersDefaultArgs<ExtArgs>
    driver?: boolean | profilesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashTransaction"]>

  export type CashTransactionSelectScalar = {
    id?: boolean
    orderId?: boolean
    driverId?: boolean
    amount?: boolean
    status?: boolean
    paymentTime?: boolean
    transferTime?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type CashTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "driverId" | "amount" | "status" | "paymentTime" | "transferTime" | "created_at" | "updated_at", ExtArgs["result"]["cashTransaction"]>
  export type CashTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | ordersDefaultArgs<ExtArgs>
    driver?: boolean | profilesDefaultArgs<ExtArgs>
  }
  export type CashTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | ordersDefaultArgs<ExtArgs>
    driver?: boolean | profilesDefaultArgs<ExtArgs>
  }
  export type CashTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | ordersDefaultArgs<ExtArgs>
    driver?: boolean | profilesDefaultArgs<ExtArgs>
  }

  export type $CashTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CashTransaction"
    objects: {
      orders: Prisma.$ordersPayload<ExtArgs>
      driver: Prisma.$profilesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      driverId: string
      amount: Prisma.Decimal
      status: $Enums.CashTransactionStatus
      paymentTime: Date | null
      transferTime: Date | null
      created_at: Date | null
      updated_at: Date | null
    }, ExtArgs["result"]["cashTransaction"]>
    composites: {}
  }

  type CashTransactionGetPayload<S extends boolean | null | undefined | CashTransactionDefaultArgs> = $Result.GetResult<Prisma.$CashTransactionPayload, S>

  type CashTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CashTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CashTransactionCountAggregateInputType | true
    }

  export interface CashTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CashTransaction'], meta: { name: 'CashTransaction' } }
    /**
     * Find zero or one CashTransaction that matches the filter.
     * @param {CashTransactionFindUniqueArgs} args - Arguments to find a CashTransaction
     * @example
     * // Get one CashTransaction
     * const cashTransaction = await prisma.cashTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CashTransactionFindUniqueArgs>(args: SelectSubset<T, CashTransactionFindUniqueArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CashTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CashTransactionFindUniqueOrThrowArgs} args - Arguments to find a CashTransaction
     * @example
     * // Get one CashTransaction
     * const cashTransaction = await prisma.cashTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CashTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, CashTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CashTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashTransactionFindFirstArgs} args - Arguments to find a CashTransaction
     * @example
     * // Get one CashTransaction
     * const cashTransaction = await prisma.cashTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CashTransactionFindFirstArgs>(args?: SelectSubset<T, CashTransactionFindFirstArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CashTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashTransactionFindFirstOrThrowArgs} args - Arguments to find a CashTransaction
     * @example
     * // Get one CashTransaction
     * const cashTransaction = await prisma.cashTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CashTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, CashTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CashTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CashTransactions
     * const cashTransactions = await prisma.cashTransaction.findMany()
     * 
     * // Get first 10 CashTransactions
     * const cashTransactions = await prisma.cashTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cashTransactionWithIdOnly = await prisma.cashTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CashTransactionFindManyArgs>(args?: SelectSubset<T, CashTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CashTransaction.
     * @param {CashTransactionCreateArgs} args - Arguments to create a CashTransaction.
     * @example
     * // Create one CashTransaction
     * const CashTransaction = await prisma.cashTransaction.create({
     *   data: {
     *     // ... data to create a CashTransaction
     *   }
     * })
     * 
     */
    create<T extends CashTransactionCreateArgs>(args: SelectSubset<T, CashTransactionCreateArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CashTransactions.
     * @param {CashTransactionCreateManyArgs} args - Arguments to create many CashTransactions.
     * @example
     * // Create many CashTransactions
     * const cashTransaction = await prisma.cashTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CashTransactionCreateManyArgs>(args?: SelectSubset<T, CashTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CashTransactions and returns the data saved in the database.
     * @param {CashTransactionCreateManyAndReturnArgs} args - Arguments to create many CashTransactions.
     * @example
     * // Create many CashTransactions
     * const cashTransaction = await prisma.cashTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CashTransactions and only return the `id`
     * const cashTransactionWithIdOnly = await prisma.cashTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CashTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, CashTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CashTransaction.
     * @param {CashTransactionDeleteArgs} args - Arguments to delete one CashTransaction.
     * @example
     * // Delete one CashTransaction
     * const CashTransaction = await prisma.cashTransaction.delete({
     *   where: {
     *     // ... filter to delete one CashTransaction
     *   }
     * })
     * 
     */
    delete<T extends CashTransactionDeleteArgs>(args: SelectSubset<T, CashTransactionDeleteArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CashTransaction.
     * @param {CashTransactionUpdateArgs} args - Arguments to update one CashTransaction.
     * @example
     * // Update one CashTransaction
     * const cashTransaction = await prisma.cashTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CashTransactionUpdateArgs>(args: SelectSubset<T, CashTransactionUpdateArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CashTransactions.
     * @param {CashTransactionDeleteManyArgs} args - Arguments to filter CashTransactions to delete.
     * @example
     * // Delete a few CashTransactions
     * const { count } = await prisma.cashTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CashTransactionDeleteManyArgs>(args?: SelectSubset<T, CashTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CashTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CashTransactions
     * const cashTransaction = await prisma.cashTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CashTransactionUpdateManyArgs>(args: SelectSubset<T, CashTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CashTransactions and returns the data updated in the database.
     * @param {CashTransactionUpdateManyAndReturnArgs} args - Arguments to update many CashTransactions.
     * @example
     * // Update many CashTransactions
     * const cashTransaction = await prisma.cashTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CashTransactions and only return the `id`
     * const cashTransactionWithIdOnly = await prisma.cashTransaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CashTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, CashTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CashTransaction.
     * @param {CashTransactionUpsertArgs} args - Arguments to update or create a CashTransaction.
     * @example
     * // Update or create a CashTransaction
     * const cashTransaction = await prisma.cashTransaction.upsert({
     *   create: {
     *     // ... data to create a CashTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CashTransaction we want to update
     *   }
     * })
     */
    upsert<T extends CashTransactionUpsertArgs>(args: SelectSubset<T, CashTransactionUpsertArgs<ExtArgs>>): Prisma__CashTransactionClient<$Result.GetResult<Prisma.$CashTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CashTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashTransactionCountArgs} args - Arguments to filter CashTransactions to count.
     * @example
     * // Count the number of CashTransactions
     * const count = await prisma.cashTransaction.count({
     *   where: {
     *     // ... the filter for the CashTransactions we want to count
     *   }
     * })
    **/
    count<T extends CashTransactionCountArgs>(
      args?: Subset<T, CashTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CashTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CashTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CashTransactionAggregateArgs>(args: Subset<T, CashTransactionAggregateArgs>): Prisma.PrismaPromise<GetCashTransactionAggregateType<T>>

    /**
     * Group by CashTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CashTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CashTransactionGroupByArgs['orderBy'] }
        : { orderBy?: CashTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CashTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCashTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CashTransaction model
   */
  readonly fields: CashTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CashTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CashTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orders<T extends ordersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ordersDefaultArgs<ExtArgs>>): Prisma__ordersClient<$Result.GetResult<Prisma.$ordersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    driver<T extends profilesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, profilesDefaultArgs<ExtArgs>>): Prisma__profilesClient<$Result.GetResult<Prisma.$profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CashTransaction model
   */
  interface CashTransactionFieldRefs {
    readonly id: FieldRef<"CashTransaction", 'String'>
    readonly orderId: FieldRef<"CashTransaction", 'String'>
    readonly driverId: FieldRef<"CashTransaction", 'String'>
    readonly amount: FieldRef<"CashTransaction", 'Decimal'>
    readonly status: FieldRef<"CashTransaction", 'CashTransactionStatus'>
    readonly paymentTime: FieldRef<"CashTransaction", 'DateTime'>
    readonly transferTime: FieldRef<"CashTransaction", 'DateTime'>
    readonly created_at: FieldRef<"CashTransaction", 'DateTime'>
    readonly updated_at: FieldRef<"CashTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CashTransaction findUnique
   */
  export type CashTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CashTransaction to fetch.
     */
    where: CashTransactionWhereUniqueInput
  }

  /**
   * CashTransaction findUniqueOrThrow
   */
  export type CashTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CashTransaction to fetch.
     */
    where: CashTransactionWhereUniqueInput
  }

  /**
   * CashTransaction findFirst
   */
  export type CashTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CashTransaction to fetch.
     */
    where?: CashTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashTransactions to fetch.
     */
    orderBy?: CashTransactionOrderByWithRelationInput | CashTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashTransactions.
     */
    cursor?: CashTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashTransactions.
     */
    distinct?: CashTransactionScalarFieldEnum | CashTransactionScalarFieldEnum[]
  }

  /**
   * CashTransaction findFirstOrThrow
   */
  export type CashTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CashTransaction to fetch.
     */
    where?: CashTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashTransactions to fetch.
     */
    orderBy?: CashTransactionOrderByWithRelationInput | CashTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashTransactions.
     */
    cursor?: CashTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashTransactions.
     */
    distinct?: CashTransactionScalarFieldEnum | CashTransactionScalarFieldEnum[]
  }

  /**
   * CashTransaction findMany
   */
  export type CashTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CashTransactions to fetch.
     */
    where?: CashTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashTransactions to fetch.
     */
    orderBy?: CashTransactionOrderByWithRelationInput | CashTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CashTransactions.
     */
    cursor?: CashTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashTransactions.
     */
    skip?: number
    distinct?: CashTransactionScalarFieldEnum | CashTransactionScalarFieldEnum[]
  }

  /**
   * CashTransaction create
   */
  export type CashTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a CashTransaction.
     */
    data: XOR<CashTransactionCreateInput, CashTransactionUncheckedCreateInput>
  }

  /**
   * CashTransaction createMany
   */
  export type CashTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CashTransactions.
     */
    data: CashTransactionCreateManyInput | CashTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CashTransaction createManyAndReturn
   */
  export type CashTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many CashTransactions.
     */
    data: CashTransactionCreateManyInput | CashTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CashTransaction update
   */
  export type CashTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a CashTransaction.
     */
    data: XOR<CashTransactionUpdateInput, CashTransactionUncheckedUpdateInput>
    /**
     * Choose, which CashTransaction to update.
     */
    where: CashTransactionWhereUniqueInput
  }

  /**
   * CashTransaction updateMany
   */
  export type CashTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CashTransactions.
     */
    data: XOR<CashTransactionUpdateManyMutationInput, CashTransactionUncheckedUpdateManyInput>
    /**
     * Filter which CashTransactions to update
     */
    where?: CashTransactionWhereInput
    /**
     * Limit how many CashTransactions to update.
     */
    limit?: number
  }

  /**
   * CashTransaction updateManyAndReturn
   */
  export type CashTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * The data used to update CashTransactions.
     */
    data: XOR<CashTransactionUpdateManyMutationInput, CashTransactionUncheckedUpdateManyInput>
    /**
     * Filter which CashTransactions to update
     */
    where?: CashTransactionWhereInput
    /**
     * Limit how many CashTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CashTransaction upsert
   */
  export type CashTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the CashTransaction to update in case it exists.
     */
    where: CashTransactionWhereUniqueInput
    /**
     * In case the CashTransaction found by the `where` argument doesn't exist, create a new CashTransaction with this data.
     */
    create: XOR<CashTransactionCreateInput, CashTransactionUncheckedCreateInput>
    /**
     * In case the CashTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CashTransactionUpdateInput, CashTransactionUncheckedUpdateInput>
  }

  /**
   * CashTransaction delete
   */
  export type CashTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
    /**
     * Filter which CashTransaction to delete.
     */
    where: CashTransactionWhereUniqueInput
  }

  /**
   * CashTransaction deleteMany
   */
  export type CashTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashTransactions to delete
     */
    where?: CashTransactionWhereInput
    /**
     * Limit how many CashTransactions to delete.
     */
    limit?: number
  }

  /**
   * CashTransaction without action
   */
  export type CashTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashTransaction
     */
    select?: CashTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashTransaction
     */
    omit?: CashTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashTransactionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const OrdersScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    pickup_location: 'pickup_location',
    delivery_location: 'delivery_location',
    sender_name: 'sender_name',
    sender_phone: 'sender_phone',
    sender_email: 'sender_email',
    sender_address: 'sender_address',
    receiver_name: 'receiver_name',
    receiver_phone: 'receiver_phone',
    receiver_email: 'receiver_email',
    package_type: 'package_type',
    package_weight_category: 'package_weight_category',
    package_weight: 'package_weight',
    package_dimension_lwh: 'package_dimension_lwh',
    package_dimension_ft: 'package_dimension_ft',
    package_measure_unit: 'package_measure_unit',
    package_contains: 'package_contains',
    package_value: 'package_value',
    schedule_pickup_date: 'schedule_pickup_date',
    schedule_pickup_option: 'schedule_pickup_option',
    delivery_option: 'delivery_option',
    payment_method: 'payment_method',
    transaction_id: 'transaction_id',
    status: 'status',
    receiver_address: 'receiver_address',
    user_id: 'user_id',
    deliveryPartner: 'deliveryPartner',
    deliveryPartnerID: 'deliveryPartnerID',
    amount: 'amount',
    cash_payment_type: 'cash_payment_type',
    otp: 'otp',
    pickup_pincode: 'pickup_pincode',
    delivery_pincode: 'delivery_pincode',
    pickupZoneId: 'pickupZoneId',
    deliveryZoneId: 'deliveryZoneId',
    pickupPartner: 'pickupPartner',
    cash_collected: 'cash_collected',
    pickupPartnerID: 'pickupPartnerID',
    cover_options: 'cover_options',
    need_cover: 'need_cover',
    isSecured: 'isSecured'
  };

  export type OrdersScalarFieldEnum = (typeof OrdersScalarFieldEnum)[keyof typeof OrdersScalarFieldEnum]


  export const OrderstatusScalarFieldEnum: {
    id: 'id',
    order_id: 'order_id',
    status: 'status',
    created_at: 'created_at',
    updated_at: 'updated_at',
    description: 'description'
  };

  export type OrderstatusScalarFieldEnum = (typeof OrderstatusScalarFieldEnum)[keyof typeof OrderstatusScalarFieldEnum]


  export const OtpsScalarFieldEnum: {
    id: 'id',
    phone: 'phone',
    otp: 'otp',
    expires_at: 'expires_at',
    created_at: 'created_at',
    used: 'used'
  };

  export type OtpsScalarFieldEnum = (typeof OtpsScalarFieldEnum)[keyof typeof OtpsScalarFieldEnum]


  export const ProfilesScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    full_name: 'full_name',
    avatar_url: 'avatar_url',
    role: 'role',
    phone: 'phone',
    password: 'password'
  };

  export type ProfilesScalarFieldEnum = (typeof ProfilesScalarFieldEnum)[keyof typeof ProfilesScalarFieldEnum]


  export const ZoneScalarFieldEnum: {
    id: 'id',
    name: 'name',
    partner: 'partner'
  };

  export type ZoneScalarFieldEnum = (typeof ZoneScalarFieldEnum)[keyof typeof ZoneScalarFieldEnum]


  export const PincodeScalarFieldEnum: {
    id: 'id',
    code: 'code',
    zoneId: 'zoneId'
  };

  export type PincodeScalarFieldEnum = (typeof PincodeScalarFieldEnum)[keyof typeof PincodeScalarFieldEnum]


  export const CashTransactionScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    driverId: 'driverId',
    amount: 'amount',
    status: 'status',
    paymentTime: 'paymentTime',
    transferTime: 'transferTime',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type CashTransactionScalarFieldEnum = (typeof CashTransactionScalarFieldEnum)[keyof typeof CashTransactionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'CashTransactionStatus'
   */
  export type EnumCashTransactionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CashTransactionStatus'>
    


  /**
   * Reference to a field of type 'CashTransactionStatus[]'
   */
  export type ListEnumCashTransactionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CashTransactionStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ordersWhereInput = {
    AND?: ordersWhereInput | ordersWhereInput[]
    OR?: ordersWhereInput[]
    NOT?: ordersWhereInput | ordersWhereInput[]
    id?: StringFilter<"orders"> | string
    created_at?: DateTimeNullableFilter<"orders"> | Date | string | null
    pickup_location?: StringFilter<"orders"> | string
    delivery_location?: StringFilter<"orders"> | string
    sender_name?: StringFilter<"orders"> | string
    sender_phone?: StringFilter<"orders"> | string
    sender_email?: StringNullableFilter<"orders"> | string | null
    sender_address?: StringFilter<"orders"> | string
    receiver_name?: StringFilter<"orders"> | string
    receiver_phone?: StringFilter<"orders"> | string
    receiver_email?: StringNullableFilter<"orders"> | string | null
    package_type?: StringFilter<"orders"> | string
    package_weight_category?: StringFilter<"orders"> | string
    package_weight?: DecimalFilter<"orders"> | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: JsonNullableFilter<"orders">
    package_dimension_ft?: JsonNullableFilter<"orders">
    package_measure_unit?: StringFilter<"orders"> | string
    package_contains?: StringNullableFilter<"orders"> | string | null
    package_value?: DecimalFilter<"orders"> | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFilter<"orders"> | Date | string
    schedule_pickup_option?: StringFilter<"orders"> | string
    delivery_option?: StringFilter<"orders"> | string
    payment_method?: StringFilter<"orders"> | string
    transaction_id?: StringFilter<"orders"> | string
    status?: StringFilter<"orders"> | string
    receiver_address?: StringFilter<"orders"> | string
    user_id?: UuidFilter<"orders"> | string
    deliveryPartner?: StringNullableFilter<"orders"> | string | null
    deliveryPartnerID?: UuidNullableFilter<"orders"> | string | null
    amount?: DecimalNullableFilter<"orders"> | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: StringNullableFilter<"orders"> | string | null
    otp?: JsonNullableFilter<"orders">
    pickup_pincode?: StringNullableFilter<"orders"> | string | null
    delivery_pincode?: StringNullableFilter<"orders"> | string | null
    pickupZoneId?: IntNullableFilter<"orders"> | number | null
    deliveryZoneId?: IntNullableFilter<"orders"> | number | null
    pickupPartner?: StringNullableFilter<"orders"> | string | null
    cash_collected?: BoolNullableFilter<"orders"> | boolean | null
    pickupPartnerID?: UuidNullableFilter<"orders"> | string | null
    cover_options?: StringNullableFilter<"orders"> | string | null
    need_cover?: BoolNullableFilter<"orders"> | boolean | null
    isSecured?: BoolNullableFilter<"orders"> | boolean | null
    deliveryZone?: XOR<ZoneNullableScalarRelationFilter, ZoneWhereInput> | null
    pickupZone?: XOR<ZoneNullableScalarRelationFilter, ZoneWhereInput> | null
    profiles?: XOR<ProfilesScalarRelationFilter, profilesWhereInput>
    orderstatus?: OrderstatusListRelationFilter
    cashTransactions?: CashTransactionListRelationFilter
  }

  export type ordersOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrderInput | SortOrder
    pickup_location?: SortOrder
    delivery_location?: SortOrder
    sender_name?: SortOrder
    sender_phone?: SortOrder
    sender_email?: SortOrderInput | SortOrder
    sender_address?: SortOrder
    receiver_name?: SortOrder
    receiver_phone?: SortOrder
    receiver_email?: SortOrderInput | SortOrder
    package_type?: SortOrder
    package_weight_category?: SortOrder
    package_weight?: SortOrder
    package_dimension_lwh?: SortOrderInput | SortOrder
    package_dimension_ft?: SortOrderInput | SortOrder
    package_measure_unit?: SortOrder
    package_contains?: SortOrderInput | SortOrder
    package_value?: SortOrder
    schedule_pickup_date?: SortOrder
    schedule_pickup_option?: SortOrder
    delivery_option?: SortOrder
    payment_method?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    receiver_address?: SortOrder
    user_id?: SortOrder
    deliveryPartner?: SortOrderInput | SortOrder
    deliveryPartnerID?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    cash_payment_type?: SortOrderInput | SortOrder
    otp?: SortOrderInput | SortOrder
    pickup_pincode?: SortOrderInput | SortOrder
    delivery_pincode?: SortOrderInput | SortOrder
    pickupZoneId?: SortOrderInput | SortOrder
    deliveryZoneId?: SortOrderInput | SortOrder
    pickupPartner?: SortOrderInput | SortOrder
    cash_collected?: SortOrderInput | SortOrder
    pickupPartnerID?: SortOrderInput | SortOrder
    cover_options?: SortOrderInput | SortOrder
    need_cover?: SortOrderInput | SortOrder
    isSecured?: SortOrderInput | SortOrder
    deliveryZone?: ZoneOrderByWithRelationInput
    pickupZone?: ZoneOrderByWithRelationInput
    profiles?: profilesOrderByWithRelationInput
    orderstatus?: orderstatusOrderByRelationAggregateInput
    cashTransactions?: CashTransactionOrderByRelationAggregateInput
  }

  export type ordersWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    transaction_id?: string
    AND?: ordersWhereInput | ordersWhereInput[]
    OR?: ordersWhereInput[]
    NOT?: ordersWhereInput | ordersWhereInput[]
    created_at?: DateTimeNullableFilter<"orders"> | Date | string | null
    pickup_location?: StringFilter<"orders"> | string
    delivery_location?: StringFilter<"orders"> | string
    sender_name?: StringFilter<"orders"> | string
    sender_phone?: StringFilter<"orders"> | string
    sender_email?: StringNullableFilter<"orders"> | string | null
    sender_address?: StringFilter<"orders"> | string
    receiver_name?: StringFilter<"orders"> | string
    receiver_phone?: StringFilter<"orders"> | string
    receiver_email?: StringNullableFilter<"orders"> | string | null
    package_type?: StringFilter<"orders"> | string
    package_weight_category?: StringFilter<"orders"> | string
    package_weight?: DecimalFilter<"orders"> | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: JsonNullableFilter<"orders">
    package_dimension_ft?: JsonNullableFilter<"orders">
    package_measure_unit?: StringFilter<"orders"> | string
    package_contains?: StringNullableFilter<"orders"> | string | null
    package_value?: DecimalFilter<"orders"> | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFilter<"orders"> | Date | string
    schedule_pickup_option?: StringFilter<"orders"> | string
    delivery_option?: StringFilter<"orders"> | string
    payment_method?: StringFilter<"orders"> | string
    status?: StringFilter<"orders"> | string
    receiver_address?: StringFilter<"orders"> | string
    user_id?: UuidFilter<"orders"> | string
    deliveryPartner?: StringNullableFilter<"orders"> | string | null
    deliveryPartnerID?: UuidNullableFilter<"orders"> | string | null
    amount?: DecimalNullableFilter<"orders"> | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: StringNullableFilter<"orders"> | string | null
    otp?: JsonNullableFilter<"orders">
    pickup_pincode?: StringNullableFilter<"orders"> | string | null
    delivery_pincode?: StringNullableFilter<"orders"> | string | null
    pickupZoneId?: IntNullableFilter<"orders"> | number | null
    deliveryZoneId?: IntNullableFilter<"orders"> | number | null
    pickupPartner?: StringNullableFilter<"orders"> | string | null
    cash_collected?: BoolNullableFilter<"orders"> | boolean | null
    pickupPartnerID?: UuidNullableFilter<"orders"> | string | null
    cover_options?: StringNullableFilter<"orders"> | string | null
    need_cover?: BoolNullableFilter<"orders"> | boolean | null
    isSecured?: BoolNullableFilter<"orders"> | boolean | null
    deliveryZone?: XOR<ZoneNullableScalarRelationFilter, ZoneWhereInput> | null
    pickupZone?: XOR<ZoneNullableScalarRelationFilter, ZoneWhereInput> | null
    profiles?: XOR<ProfilesScalarRelationFilter, profilesWhereInput>
    orderstatus?: OrderstatusListRelationFilter
    cashTransactions?: CashTransactionListRelationFilter
  }, "id" | "id" | "transaction_id">

  export type ordersOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrderInput | SortOrder
    pickup_location?: SortOrder
    delivery_location?: SortOrder
    sender_name?: SortOrder
    sender_phone?: SortOrder
    sender_email?: SortOrderInput | SortOrder
    sender_address?: SortOrder
    receiver_name?: SortOrder
    receiver_phone?: SortOrder
    receiver_email?: SortOrderInput | SortOrder
    package_type?: SortOrder
    package_weight_category?: SortOrder
    package_weight?: SortOrder
    package_dimension_lwh?: SortOrderInput | SortOrder
    package_dimension_ft?: SortOrderInput | SortOrder
    package_measure_unit?: SortOrder
    package_contains?: SortOrderInput | SortOrder
    package_value?: SortOrder
    schedule_pickup_date?: SortOrder
    schedule_pickup_option?: SortOrder
    delivery_option?: SortOrder
    payment_method?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    receiver_address?: SortOrder
    user_id?: SortOrder
    deliveryPartner?: SortOrderInput | SortOrder
    deliveryPartnerID?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    cash_payment_type?: SortOrderInput | SortOrder
    otp?: SortOrderInput | SortOrder
    pickup_pincode?: SortOrderInput | SortOrder
    delivery_pincode?: SortOrderInput | SortOrder
    pickupZoneId?: SortOrderInput | SortOrder
    deliveryZoneId?: SortOrderInput | SortOrder
    pickupPartner?: SortOrderInput | SortOrder
    cash_collected?: SortOrderInput | SortOrder
    pickupPartnerID?: SortOrderInput | SortOrder
    cover_options?: SortOrderInput | SortOrder
    need_cover?: SortOrderInput | SortOrder
    isSecured?: SortOrderInput | SortOrder
    _count?: ordersCountOrderByAggregateInput
    _avg?: ordersAvgOrderByAggregateInput
    _max?: ordersMaxOrderByAggregateInput
    _min?: ordersMinOrderByAggregateInput
    _sum?: ordersSumOrderByAggregateInput
  }

  export type ordersScalarWhereWithAggregatesInput = {
    AND?: ordersScalarWhereWithAggregatesInput | ordersScalarWhereWithAggregatesInput[]
    OR?: ordersScalarWhereWithAggregatesInput[]
    NOT?: ordersScalarWhereWithAggregatesInput | ordersScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"orders"> | string
    created_at?: DateTimeNullableWithAggregatesFilter<"orders"> | Date | string | null
    pickup_location?: StringWithAggregatesFilter<"orders"> | string
    delivery_location?: StringWithAggregatesFilter<"orders"> | string
    sender_name?: StringWithAggregatesFilter<"orders"> | string
    sender_phone?: StringWithAggregatesFilter<"orders"> | string
    sender_email?: StringNullableWithAggregatesFilter<"orders"> | string | null
    sender_address?: StringWithAggregatesFilter<"orders"> | string
    receiver_name?: StringWithAggregatesFilter<"orders"> | string
    receiver_phone?: StringWithAggregatesFilter<"orders"> | string
    receiver_email?: StringNullableWithAggregatesFilter<"orders"> | string | null
    package_type?: StringWithAggregatesFilter<"orders"> | string
    package_weight_category?: StringWithAggregatesFilter<"orders"> | string
    package_weight?: DecimalWithAggregatesFilter<"orders"> | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: JsonNullableWithAggregatesFilter<"orders">
    package_dimension_ft?: JsonNullableWithAggregatesFilter<"orders">
    package_measure_unit?: StringWithAggregatesFilter<"orders"> | string
    package_contains?: StringNullableWithAggregatesFilter<"orders"> | string | null
    package_value?: DecimalWithAggregatesFilter<"orders"> | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeWithAggregatesFilter<"orders"> | Date | string
    schedule_pickup_option?: StringWithAggregatesFilter<"orders"> | string
    delivery_option?: StringWithAggregatesFilter<"orders"> | string
    payment_method?: StringWithAggregatesFilter<"orders"> | string
    transaction_id?: StringWithAggregatesFilter<"orders"> | string
    status?: StringWithAggregatesFilter<"orders"> | string
    receiver_address?: StringWithAggregatesFilter<"orders"> | string
    user_id?: UuidWithAggregatesFilter<"orders"> | string
    deliveryPartner?: StringNullableWithAggregatesFilter<"orders"> | string | null
    deliveryPartnerID?: UuidNullableWithAggregatesFilter<"orders"> | string | null
    amount?: DecimalNullableWithAggregatesFilter<"orders"> | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: StringNullableWithAggregatesFilter<"orders"> | string | null
    otp?: JsonNullableWithAggregatesFilter<"orders">
    pickup_pincode?: StringNullableWithAggregatesFilter<"orders"> | string | null
    delivery_pincode?: StringNullableWithAggregatesFilter<"orders"> | string | null
    pickupZoneId?: IntNullableWithAggregatesFilter<"orders"> | number | null
    deliveryZoneId?: IntNullableWithAggregatesFilter<"orders"> | number | null
    pickupPartner?: StringNullableWithAggregatesFilter<"orders"> | string | null
    cash_collected?: BoolNullableWithAggregatesFilter<"orders"> | boolean | null
    pickupPartnerID?: UuidNullableWithAggregatesFilter<"orders"> | string | null
    cover_options?: StringNullableWithAggregatesFilter<"orders"> | string | null
    need_cover?: BoolNullableWithAggregatesFilter<"orders"> | boolean | null
    isSecured?: BoolNullableWithAggregatesFilter<"orders"> | boolean | null
  }

  export type orderstatusWhereInput = {
    AND?: orderstatusWhereInput | orderstatusWhereInput[]
    OR?: orderstatusWhereInput[]
    NOT?: orderstatusWhereInput | orderstatusWhereInput[]
    id?: UuidFilter<"orderstatus"> | string
    order_id?: StringNullableFilter<"orderstatus"> | string | null
    status?: StringFilter<"orderstatus"> | string
    created_at?: DateTimeNullableFilter<"orderstatus"> | Date | string | null
    updated_at?: DateTimeNullableFilter<"orderstatus"> | Date | string | null
    description?: StringNullableFilter<"orderstatus"> | string | null
    orders?: XOR<OrdersNullableScalarRelationFilter, ordersWhereInput> | null
  }

  export type orderstatusOrderByWithRelationInput = {
    id?: SortOrder
    order_id?: SortOrderInput | SortOrder
    status?: SortOrder
    created_at?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    orders?: ordersOrderByWithRelationInput
  }

  export type orderstatusWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: orderstatusWhereInput | orderstatusWhereInput[]
    OR?: orderstatusWhereInput[]
    NOT?: orderstatusWhereInput | orderstatusWhereInput[]
    order_id?: StringNullableFilter<"orderstatus"> | string | null
    status?: StringFilter<"orderstatus"> | string
    created_at?: DateTimeNullableFilter<"orderstatus"> | Date | string | null
    updated_at?: DateTimeNullableFilter<"orderstatus"> | Date | string | null
    description?: StringNullableFilter<"orderstatus"> | string | null
    orders?: XOR<OrdersNullableScalarRelationFilter, ordersWhereInput> | null
  }, "id">

  export type orderstatusOrderByWithAggregationInput = {
    id?: SortOrder
    order_id?: SortOrderInput | SortOrder
    status?: SortOrder
    created_at?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    _count?: orderstatusCountOrderByAggregateInput
    _max?: orderstatusMaxOrderByAggregateInput
    _min?: orderstatusMinOrderByAggregateInput
  }

  export type orderstatusScalarWhereWithAggregatesInput = {
    AND?: orderstatusScalarWhereWithAggregatesInput | orderstatusScalarWhereWithAggregatesInput[]
    OR?: orderstatusScalarWhereWithAggregatesInput[]
    NOT?: orderstatusScalarWhereWithAggregatesInput | orderstatusScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"orderstatus"> | string
    order_id?: StringNullableWithAggregatesFilter<"orderstatus"> | string | null
    status?: StringWithAggregatesFilter<"orderstatus"> | string
    created_at?: DateTimeNullableWithAggregatesFilter<"orderstatus"> | Date | string | null
    updated_at?: DateTimeNullableWithAggregatesFilter<"orderstatus"> | Date | string | null
    description?: StringNullableWithAggregatesFilter<"orderstatus"> | string | null
  }

  export type otpsWhereInput = {
    AND?: otpsWhereInput | otpsWhereInput[]
    OR?: otpsWhereInput[]
    NOT?: otpsWhereInput | otpsWhereInput[]
    id?: BigIntFilter<"otps"> | bigint | number
    phone?: StringFilter<"otps"> | string
    otp?: StringFilter<"otps"> | string
    expires_at?: DateTimeFilter<"otps"> | Date | string
    created_at?: DateTimeFilter<"otps"> | Date | string
    used?: BoolNullableFilter<"otps"> | boolean | null
  }

  export type otpsOrderByWithRelationInput = {
    id?: SortOrder
    phone?: SortOrder
    otp?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    used?: SortOrderInput | SortOrder
  }

  export type otpsWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: otpsWhereInput | otpsWhereInput[]
    OR?: otpsWhereInput[]
    NOT?: otpsWhereInput | otpsWhereInput[]
    phone?: StringFilter<"otps"> | string
    otp?: StringFilter<"otps"> | string
    expires_at?: DateTimeFilter<"otps"> | Date | string
    created_at?: DateTimeFilter<"otps"> | Date | string
    used?: BoolNullableFilter<"otps"> | boolean | null
  }, "id">

  export type otpsOrderByWithAggregationInput = {
    id?: SortOrder
    phone?: SortOrder
    otp?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    used?: SortOrderInput | SortOrder
    _count?: otpsCountOrderByAggregateInput
    _avg?: otpsAvgOrderByAggregateInput
    _max?: otpsMaxOrderByAggregateInput
    _min?: otpsMinOrderByAggregateInput
    _sum?: otpsSumOrderByAggregateInput
  }

  export type otpsScalarWhereWithAggregatesInput = {
    AND?: otpsScalarWhereWithAggregatesInput | otpsScalarWhereWithAggregatesInput[]
    OR?: otpsScalarWhereWithAggregatesInput[]
    NOT?: otpsScalarWhereWithAggregatesInput | otpsScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"otps"> | bigint | number
    phone?: StringWithAggregatesFilter<"otps"> | string
    otp?: StringWithAggregatesFilter<"otps"> | string
    expires_at?: DateTimeWithAggregatesFilter<"otps"> | Date | string
    created_at?: DateTimeWithAggregatesFilter<"otps"> | Date | string
    used?: BoolNullableWithAggregatesFilter<"otps"> | boolean | null
  }

  export type profilesWhereInput = {
    AND?: profilesWhereInput | profilesWhereInput[]
    OR?: profilesWhereInput[]
    NOT?: profilesWhereInput | profilesWhereInput[]
    id?: UuidFilter<"profiles"> | string
    created_at?: DateTimeNullableFilter<"profiles"> | Date | string | null
    full_name?: StringNullableFilter<"profiles"> | string | null
    avatar_url?: StringNullableFilter<"profiles"> | string | null
    role?: StringNullableFilter<"profiles"> | string | null
    phone?: StringNullableFilter<"profiles"> | string | null
    password?: StringNullableFilter<"profiles"> | string | null
    orders?: OrdersListRelationFilter
    cashTransactions?: CashTransactionListRelationFilter
  }

  export type profilesOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrderInput | SortOrder
    full_name?: SortOrderInput | SortOrder
    avatar_url?: SortOrderInput | SortOrder
    role?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    orders?: ordersOrderByRelationAggregateInput
    cashTransactions?: CashTransactionOrderByRelationAggregateInput
  }

  export type profilesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    phone?: string
    AND?: profilesWhereInput | profilesWhereInput[]
    OR?: profilesWhereInput[]
    NOT?: profilesWhereInput | profilesWhereInput[]
    created_at?: DateTimeNullableFilter<"profiles"> | Date | string | null
    full_name?: StringNullableFilter<"profiles"> | string | null
    avatar_url?: StringNullableFilter<"profiles"> | string | null
    role?: StringNullableFilter<"profiles"> | string | null
    password?: StringNullableFilter<"profiles"> | string | null
    orders?: OrdersListRelationFilter
    cashTransactions?: CashTransactionListRelationFilter
  }, "id" | "phone">

  export type profilesOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrderInput | SortOrder
    full_name?: SortOrderInput | SortOrder
    avatar_url?: SortOrderInput | SortOrder
    role?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    _count?: profilesCountOrderByAggregateInput
    _max?: profilesMaxOrderByAggregateInput
    _min?: profilesMinOrderByAggregateInput
  }

  export type profilesScalarWhereWithAggregatesInput = {
    AND?: profilesScalarWhereWithAggregatesInput | profilesScalarWhereWithAggregatesInput[]
    OR?: profilesScalarWhereWithAggregatesInput[]
    NOT?: profilesScalarWhereWithAggregatesInput | profilesScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"profiles"> | string
    created_at?: DateTimeNullableWithAggregatesFilter<"profiles"> | Date | string | null
    full_name?: StringNullableWithAggregatesFilter<"profiles"> | string | null
    avatar_url?: StringNullableWithAggregatesFilter<"profiles"> | string | null
    role?: StringNullableWithAggregatesFilter<"profiles"> | string | null
    phone?: StringNullableWithAggregatesFilter<"profiles"> | string | null
    password?: StringNullableWithAggregatesFilter<"profiles"> | string | null
  }

  export type ZoneWhereInput = {
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    id?: IntFilter<"Zone"> | number
    name?: StringFilter<"Zone"> | string
    partner?: StringFilter<"Zone"> | string
    pincodes?: PincodeListRelationFilter
    deliveryOrders?: OrdersListRelationFilter
    pickupOrders?: OrdersListRelationFilter
  }

  export type ZoneOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    partner?: SortOrder
    pincodes?: PincodeOrderByRelationAggregateInput
    deliveryOrders?: ordersOrderByRelationAggregateInput
    pickupOrders?: ordersOrderByRelationAggregateInput
  }

  export type ZoneWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    partner?: StringFilter<"Zone"> | string
    pincodes?: PincodeListRelationFilter
    deliveryOrders?: OrdersListRelationFilter
    pickupOrders?: OrdersListRelationFilter
  }, "id" | "name">

  export type ZoneOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    partner?: SortOrder
    _count?: ZoneCountOrderByAggregateInput
    _avg?: ZoneAvgOrderByAggregateInput
    _max?: ZoneMaxOrderByAggregateInput
    _min?: ZoneMinOrderByAggregateInput
    _sum?: ZoneSumOrderByAggregateInput
  }

  export type ZoneScalarWhereWithAggregatesInput = {
    AND?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    OR?: ZoneScalarWhereWithAggregatesInput[]
    NOT?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Zone"> | number
    name?: StringWithAggregatesFilter<"Zone"> | string
    partner?: StringWithAggregatesFilter<"Zone"> | string
  }

  export type PincodeWhereInput = {
    AND?: PincodeWhereInput | PincodeWhereInput[]
    OR?: PincodeWhereInput[]
    NOT?: PincodeWhereInput | PincodeWhereInput[]
    id?: IntFilter<"Pincode"> | number
    code?: StringFilter<"Pincode"> | string
    zoneId?: IntFilter<"Pincode"> | number
    zone?: XOR<ZoneScalarRelationFilter, ZoneWhereInput>
  }

  export type PincodeOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    zoneId?: SortOrder
    zone?: ZoneOrderByWithRelationInput
  }

  export type PincodeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: PincodeWhereInput | PincodeWhereInput[]
    OR?: PincodeWhereInput[]
    NOT?: PincodeWhereInput | PincodeWhereInput[]
    zoneId?: IntFilter<"Pincode"> | number
    zone?: XOR<ZoneScalarRelationFilter, ZoneWhereInput>
  }, "id" | "code">

  export type PincodeOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    zoneId?: SortOrder
    _count?: PincodeCountOrderByAggregateInput
    _avg?: PincodeAvgOrderByAggregateInput
    _max?: PincodeMaxOrderByAggregateInput
    _min?: PincodeMinOrderByAggregateInput
    _sum?: PincodeSumOrderByAggregateInput
  }

  export type PincodeScalarWhereWithAggregatesInput = {
    AND?: PincodeScalarWhereWithAggregatesInput | PincodeScalarWhereWithAggregatesInput[]
    OR?: PincodeScalarWhereWithAggregatesInput[]
    NOT?: PincodeScalarWhereWithAggregatesInput | PincodeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Pincode"> | number
    code?: StringWithAggregatesFilter<"Pincode"> | string
    zoneId?: IntWithAggregatesFilter<"Pincode"> | number
  }

  export type CashTransactionWhereInput = {
    AND?: CashTransactionWhereInput | CashTransactionWhereInput[]
    OR?: CashTransactionWhereInput[]
    NOT?: CashTransactionWhereInput | CashTransactionWhereInput[]
    id?: UuidFilter<"CashTransaction"> | string
    orderId?: StringFilter<"CashTransaction"> | string
    driverId?: UuidFilter<"CashTransaction"> | string
    amount?: DecimalFilter<"CashTransaction"> | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFilter<"CashTransaction"> | $Enums.CashTransactionStatus
    paymentTime?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    transferTime?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    created_at?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    updated_at?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    orders?: XOR<OrdersScalarRelationFilter, ordersWhereInput>
    driver?: XOR<ProfilesScalarRelationFilter, profilesWhereInput>
  }

  export type CashTransactionOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    driverId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    paymentTime?: SortOrderInput | SortOrder
    transferTime?: SortOrderInput | SortOrder
    created_at?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    orders?: ordersOrderByWithRelationInput
    driver?: profilesOrderByWithRelationInput
  }

  export type CashTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CashTransactionWhereInput | CashTransactionWhereInput[]
    OR?: CashTransactionWhereInput[]
    NOT?: CashTransactionWhereInput | CashTransactionWhereInput[]
    orderId?: StringFilter<"CashTransaction"> | string
    driverId?: UuidFilter<"CashTransaction"> | string
    amount?: DecimalFilter<"CashTransaction"> | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFilter<"CashTransaction"> | $Enums.CashTransactionStatus
    paymentTime?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    transferTime?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    created_at?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    updated_at?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    orders?: XOR<OrdersScalarRelationFilter, ordersWhereInput>
    driver?: XOR<ProfilesScalarRelationFilter, profilesWhereInput>
  }, "id">

  export type CashTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    driverId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    paymentTime?: SortOrderInput | SortOrder
    transferTime?: SortOrderInput | SortOrder
    created_at?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    _count?: CashTransactionCountOrderByAggregateInput
    _avg?: CashTransactionAvgOrderByAggregateInput
    _max?: CashTransactionMaxOrderByAggregateInput
    _min?: CashTransactionMinOrderByAggregateInput
    _sum?: CashTransactionSumOrderByAggregateInput
  }

  export type CashTransactionScalarWhereWithAggregatesInput = {
    AND?: CashTransactionScalarWhereWithAggregatesInput | CashTransactionScalarWhereWithAggregatesInput[]
    OR?: CashTransactionScalarWhereWithAggregatesInput[]
    NOT?: CashTransactionScalarWhereWithAggregatesInput | CashTransactionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"CashTransaction"> | string
    orderId?: StringWithAggregatesFilter<"CashTransaction"> | string
    driverId?: UuidWithAggregatesFilter<"CashTransaction"> | string
    amount?: DecimalWithAggregatesFilter<"CashTransaction"> | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusWithAggregatesFilter<"CashTransaction"> | $Enums.CashTransactionStatus
    paymentTime?: DateTimeNullableWithAggregatesFilter<"CashTransaction"> | Date | string | null
    transferTime?: DateTimeNullableWithAggregatesFilter<"CashTransaction"> | Date | string | null
    created_at?: DateTimeNullableWithAggregatesFilter<"CashTransaction"> | Date | string | null
    updated_at?: DateTimeNullableWithAggregatesFilter<"CashTransaction"> | Date | string | null
  }

  export type ordersCreateInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    deliveryZone?: ZoneCreateNestedOneWithoutDeliveryOrdersInput
    pickupZone?: ZoneCreateNestedOneWithoutPickupOrdersInput
    profiles: profilesCreateNestedOneWithoutOrdersInput
    orderstatus?: orderstatusCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionCreateNestedManyWithoutOrdersInput
  }

  export type ordersUncheckedCreateInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    orderstatus?: orderstatusUncheckedCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionUncheckedCreateNestedManyWithoutOrdersInput
  }

  export type ordersUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deliveryZone?: ZoneUpdateOneWithoutDeliveryOrdersNestedInput
    pickupZone?: ZoneUpdateOneWithoutPickupOrdersNestedInput
    profiles?: profilesUpdateOneRequiredWithoutOrdersNestedInput
    orderstatus?: orderstatusUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    orderstatus?: orderstatusUncheckedUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUncheckedUpdateManyWithoutOrdersNestedInput
  }

  export type ordersCreateManyInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
  }

  export type ordersUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type ordersUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type orderstatusCreateInput = {
    id?: string
    status: string
    created_at?: Date | string | null
    updated_at?: Date | string | null
    description?: string | null
    orders?: ordersCreateNestedOneWithoutOrderstatusInput
  }

  export type orderstatusUncheckedCreateInput = {
    id?: string
    order_id?: string | null
    status: string
    created_at?: Date | string | null
    updated_at?: Date | string | null
    description?: string | null
  }

  export type orderstatusUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    orders?: ordersUpdateOneWithoutOrderstatusNestedInput
  }

  export type orderstatusUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    order_id?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type orderstatusCreateManyInput = {
    id?: string
    order_id?: string | null
    status: string
    created_at?: Date | string | null
    updated_at?: Date | string | null
    description?: string | null
  }

  export type orderstatusUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type orderstatusUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    order_id?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type otpsCreateInput = {
    id?: bigint | number
    phone: string
    otp: string
    expires_at: Date | string
    created_at?: Date | string
    used?: boolean | null
  }

  export type otpsUncheckedCreateInput = {
    id?: bigint | number
    phone: string
    otp: string
    expires_at: Date | string
    created_at?: Date | string
    used?: boolean | null
  }

  export type otpsUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    phone?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type otpsUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    phone?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type otpsCreateManyInput = {
    id?: bigint | number
    phone: string
    otp: string
    expires_at: Date | string
    created_at?: Date | string
    used?: boolean | null
  }

  export type otpsUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    phone?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type otpsUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    phone?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type profilesCreateInput = {
    id?: string
    created_at?: Date | string | null
    full_name?: string | null
    avatar_url?: string | null
    role?: string | null
    phone?: string | null
    password?: string | null
    orders?: ordersCreateNestedManyWithoutProfilesInput
    cashTransactions?: CashTransactionCreateNestedManyWithoutDriverInput
  }

  export type profilesUncheckedCreateInput = {
    id?: string
    created_at?: Date | string | null
    full_name?: string | null
    avatar_url?: string | null
    role?: string | null
    phone?: string | null
    password?: string | null
    orders?: ordersUncheckedCreateNestedManyWithoutProfilesInput
    cashTransactions?: CashTransactionUncheckedCreateNestedManyWithoutDriverInput
  }

  export type profilesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    orders?: ordersUpdateManyWithoutProfilesNestedInput
    cashTransactions?: CashTransactionUpdateManyWithoutDriverNestedInput
  }

  export type profilesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    orders?: ordersUncheckedUpdateManyWithoutProfilesNestedInput
    cashTransactions?: CashTransactionUncheckedUpdateManyWithoutDriverNestedInput
  }

  export type profilesCreateManyInput = {
    id?: string
    created_at?: Date | string | null
    full_name?: string | null
    avatar_url?: string | null
    role?: string | null
    phone?: string | null
    password?: string | null
  }

  export type profilesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type profilesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ZoneCreateInput = {
    name: string
    partner: string
    pincodes?: PincodeCreateNestedManyWithoutZoneInput
    deliveryOrders?: ordersCreateNestedManyWithoutDeliveryZoneInput
    pickupOrders?: ordersCreateNestedManyWithoutPickupZoneInput
  }

  export type ZoneUncheckedCreateInput = {
    id?: number
    name: string
    partner: string
    pincodes?: PincodeUncheckedCreateNestedManyWithoutZoneInput
    deliveryOrders?: ordersUncheckedCreateNestedManyWithoutDeliveryZoneInput
    pickupOrders?: ordersUncheckedCreateNestedManyWithoutPickupZoneInput
  }

  export type ZoneUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    pincodes?: PincodeUpdateManyWithoutZoneNestedInput
    deliveryOrders?: ordersUpdateManyWithoutDeliveryZoneNestedInput
    pickupOrders?: ordersUpdateManyWithoutPickupZoneNestedInput
  }

  export type ZoneUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    pincodes?: PincodeUncheckedUpdateManyWithoutZoneNestedInput
    deliveryOrders?: ordersUncheckedUpdateManyWithoutDeliveryZoneNestedInput
    pickupOrders?: ordersUncheckedUpdateManyWithoutPickupZoneNestedInput
  }

  export type ZoneCreateManyInput = {
    id?: number
    name: string
    partner: string
  }

  export type ZoneUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
  }

  export type ZoneUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
  }

  export type PincodeCreateInput = {
    code: string
    zone: ZoneCreateNestedOneWithoutPincodesInput
  }

  export type PincodeUncheckedCreateInput = {
    id?: number
    code: string
    zoneId: number
  }

  export type PincodeUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    zone?: ZoneUpdateOneRequiredWithoutPincodesNestedInput
  }

  export type PincodeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    zoneId?: IntFieldUpdateOperationsInput | number
  }

  export type PincodeCreateManyInput = {
    id?: number
    code: string
    zoneId: number
  }

  export type PincodeUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
  }

  export type PincodeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    zoneId?: IntFieldUpdateOperationsInput | number
  }

  export type CashTransactionCreateInput = {
    id?: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
    orders: ordersCreateNestedOneWithoutCashTransactionsInput
    driver: profilesCreateNestedOneWithoutCashTransactionsInput
  }

  export type CashTransactionUncheckedCreateInput = {
    id?: string
    orderId: string
    driverId: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
  }

  export type CashTransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    orders?: ordersUpdateOneRequiredWithoutCashTransactionsNestedInput
    driver?: profilesUpdateOneRequiredWithoutCashTransactionsNestedInput
  }

  export type CashTransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CashTransactionCreateManyInput = {
    id?: string
    orderId: string
    driverId: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
  }

  export type CashTransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CashTransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type ZoneNullableScalarRelationFilter = {
    is?: ZoneWhereInput | null
    isNot?: ZoneWhereInput | null
  }

  export type ProfilesScalarRelationFilter = {
    is?: profilesWhereInput
    isNot?: profilesWhereInput
  }

  export type OrderstatusListRelationFilter = {
    every?: orderstatusWhereInput
    some?: orderstatusWhereInput
    none?: orderstatusWhereInput
  }

  export type CashTransactionListRelationFilter = {
    every?: CashTransactionWhereInput
    some?: CashTransactionWhereInput
    none?: CashTransactionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type orderstatusOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CashTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ordersCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    pickup_location?: SortOrder
    delivery_location?: SortOrder
    sender_name?: SortOrder
    sender_phone?: SortOrder
    sender_email?: SortOrder
    sender_address?: SortOrder
    receiver_name?: SortOrder
    receiver_phone?: SortOrder
    receiver_email?: SortOrder
    package_type?: SortOrder
    package_weight_category?: SortOrder
    package_weight?: SortOrder
    package_dimension_lwh?: SortOrder
    package_dimension_ft?: SortOrder
    package_measure_unit?: SortOrder
    package_contains?: SortOrder
    package_value?: SortOrder
    schedule_pickup_date?: SortOrder
    schedule_pickup_option?: SortOrder
    delivery_option?: SortOrder
    payment_method?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    receiver_address?: SortOrder
    user_id?: SortOrder
    deliveryPartner?: SortOrder
    deliveryPartnerID?: SortOrder
    amount?: SortOrder
    cash_payment_type?: SortOrder
    otp?: SortOrder
    pickup_pincode?: SortOrder
    delivery_pincode?: SortOrder
    pickupZoneId?: SortOrder
    deliveryZoneId?: SortOrder
    pickupPartner?: SortOrder
    cash_collected?: SortOrder
    pickupPartnerID?: SortOrder
    cover_options?: SortOrder
    need_cover?: SortOrder
    isSecured?: SortOrder
  }

  export type ordersAvgOrderByAggregateInput = {
    package_weight?: SortOrder
    package_value?: SortOrder
    amount?: SortOrder
    pickupZoneId?: SortOrder
    deliveryZoneId?: SortOrder
  }

  export type ordersMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    pickup_location?: SortOrder
    delivery_location?: SortOrder
    sender_name?: SortOrder
    sender_phone?: SortOrder
    sender_email?: SortOrder
    sender_address?: SortOrder
    receiver_name?: SortOrder
    receiver_phone?: SortOrder
    receiver_email?: SortOrder
    package_type?: SortOrder
    package_weight_category?: SortOrder
    package_weight?: SortOrder
    package_measure_unit?: SortOrder
    package_contains?: SortOrder
    package_value?: SortOrder
    schedule_pickup_date?: SortOrder
    schedule_pickup_option?: SortOrder
    delivery_option?: SortOrder
    payment_method?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    receiver_address?: SortOrder
    user_id?: SortOrder
    deliveryPartner?: SortOrder
    deliveryPartnerID?: SortOrder
    amount?: SortOrder
    cash_payment_type?: SortOrder
    pickup_pincode?: SortOrder
    delivery_pincode?: SortOrder
    pickupZoneId?: SortOrder
    deliveryZoneId?: SortOrder
    pickupPartner?: SortOrder
    cash_collected?: SortOrder
    pickupPartnerID?: SortOrder
    cover_options?: SortOrder
    need_cover?: SortOrder
    isSecured?: SortOrder
  }

  export type ordersMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    pickup_location?: SortOrder
    delivery_location?: SortOrder
    sender_name?: SortOrder
    sender_phone?: SortOrder
    sender_email?: SortOrder
    sender_address?: SortOrder
    receiver_name?: SortOrder
    receiver_phone?: SortOrder
    receiver_email?: SortOrder
    package_type?: SortOrder
    package_weight_category?: SortOrder
    package_weight?: SortOrder
    package_measure_unit?: SortOrder
    package_contains?: SortOrder
    package_value?: SortOrder
    schedule_pickup_date?: SortOrder
    schedule_pickup_option?: SortOrder
    delivery_option?: SortOrder
    payment_method?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    receiver_address?: SortOrder
    user_id?: SortOrder
    deliveryPartner?: SortOrder
    deliveryPartnerID?: SortOrder
    amount?: SortOrder
    cash_payment_type?: SortOrder
    pickup_pincode?: SortOrder
    delivery_pincode?: SortOrder
    pickupZoneId?: SortOrder
    deliveryZoneId?: SortOrder
    pickupPartner?: SortOrder
    cash_collected?: SortOrder
    pickupPartnerID?: SortOrder
    cover_options?: SortOrder
    need_cover?: SortOrder
    isSecured?: SortOrder
  }

  export type ordersSumOrderByAggregateInput = {
    package_weight?: SortOrder
    package_value?: SortOrder
    amount?: SortOrder
    pickupZoneId?: SortOrder
    deliveryZoneId?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type OrdersNullableScalarRelationFilter = {
    is?: ordersWhereInput | null
    isNot?: ordersWhereInput | null
  }

  export type orderstatusCountOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    description?: SortOrder
  }

  export type orderstatusMaxOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    description?: SortOrder
  }

  export type orderstatusMinOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    description?: SortOrder
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type otpsCountOrderByAggregateInput = {
    id?: SortOrder
    phone?: SortOrder
    otp?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    used?: SortOrder
  }

  export type otpsAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type otpsMaxOrderByAggregateInput = {
    id?: SortOrder
    phone?: SortOrder
    otp?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    used?: SortOrder
  }

  export type otpsMinOrderByAggregateInput = {
    id?: SortOrder
    phone?: SortOrder
    otp?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    used?: SortOrder
  }

  export type otpsSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type OrdersListRelationFilter = {
    every?: ordersWhereInput
    some?: ordersWhereInput
    none?: ordersWhereInput
  }

  export type ordersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type profilesCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    full_name?: SortOrder
    avatar_url?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    password?: SortOrder
  }

  export type profilesMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    full_name?: SortOrder
    avatar_url?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    password?: SortOrder
  }

  export type profilesMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    full_name?: SortOrder
    avatar_url?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    password?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type PincodeListRelationFilter = {
    every?: PincodeWhereInput
    some?: PincodeWhereInput
    none?: PincodeWhereInput
  }

  export type PincodeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ZoneCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    partner?: SortOrder
  }

  export type ZoneAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ZoneMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    partner?: SortOrder
  }

  export type ZoneMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    partner?: SortOrder
  }

  export type ZoneSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type ZoneScalarRelationFilter = {
    is?: ZoneWhereInput
    isNot?: ZoneWhereInput
  }

  export type PincodeCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    zoneId?: SortOrder
  }

  export type PincodeAvgOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
  }

  export type PincodeMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    zoneId?: SortOrder
  }

  export type PincodeMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    zoneId?: SortOrder
  }

  export type PincodeSumOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
  }

  export type EnumCashTransactionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CashTransactionStatus | EnumCashTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCashTransactionStatusFilter<$PrismaModel> | $Enums.CashTransactionStatus
  }

  export type OrdersScalarRelationFilter = {
    is?: ordersWhereInput
    isNot?: ordersWhereInput
  }

  export type CashTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    driverId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    paymentTime?: SortOrder
    transferTime?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CashTransactionAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type CashTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    driverId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    paymentTime?: SortOrder
    transferTime?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CashTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    driverId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    paymentTime?: SortOrder
    transferTime?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CashTransactionSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type EnumCashTransactionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CashTransactionStatus | EnumCashTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCashTransactionStatusWithAggregatesFilter<$PrismaModel> | $Enums.CashTransactionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCashTransactionStatusFilter<$PrismaModel>
    _max?: NestedEnumCashTransactionStatusFilter<$PrismaModel>
  }

  export type ZoneCreateNestedOneWithoutDeliveryOrdersInput = {
    create?: XOR<ZoneCreateWithoutDeliveryOrdersInput, ZoneUncheckedCreateWithoutDeliveryOrdersInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutDeliveryOrdersInput
    connect?: ZoneWhereUniqueInput
  }

  export type ZoneCreateNestedOneWithoutPickupOrdersInput = {
    create?: XOR<ZoneCreateWithoutPickupOrdersInput, ZoneUncheckedCreateWithoutPickupOrdersInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutPickupOrdersInput
    connect?: ZoneWhereUniqueInput
  }

  export type profilesCreateNestedOneWithoutOrdersInput = {
    create?: XOR<profilesCreateWithoutOrdersInput, profilesUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: profilesCreateOrConnectWithoutOrdersInput
    connect?: profilesWhereUniqueInput
  }

  export type orderstatusCreateNestedManyWithoutOrdersInput = {
    create?: XOR<orderstatusCreateWithoutOrdersInput, orderstatusUncheckedCreateWithoutOrdersInput> | orderstatusCreateWithoutOrdersInput[] | orderstatusUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: orderstatusCreateOrConnectWithoutOrdersInput | orderstatusCreateOrConnectWithoutOrdersInput[]
    createMany?: orderstatusCreateManyOrdersInputEnvelope
    connect?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
  }

  export type CashTransactionCreateNestedManyWithoutOrdersInput = {
    create?: XOR<CashTransactionCreateWithoutOrdersInput, CashTransactionUncheckedCreateWithoutOrdersInput> | CashTransactionCreateWithoutOrdersInput[] | CashTransactionUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutOrdersInput | CashTransactionCreateOrConnectWithoutOrdersInput[]
    createMany?: CashTransactionCreateManyOrdersInputEnvelope
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
  }

  export type orderstatusUncheckedCreateNestedManyWithoutOrdersInput = {
    create?: XOR<orderstatusCreateWithoutOrdersInput, orderstatusUncheckedCreateWithoutOrdersInput> | orderstatusCreateWithoutOrdersInput[] | orderstatusUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: orderstatusCreateOrConnectWithoutOrdersInput | orderstatusCreateOrConnectWithoutOrdersInput[]
    createMany?: orderstatusCreateManyOrdersInputEnvelope
    connect?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
  }

  export type CashTransactionUncheckedCreateNestedManyWithoutOrdersInput = {
    create?: XOR<CashTransactionCreateWithoutOrdersInput, CashTransactionUncheckedCreateWithoutOrdersInput> | CashTransactionCreateWithoutOrdersInput[] | CashTransactionUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutOrdersInput | CashTransactionCreateOrConnectWithoutOrdersInput[]
    createMany?: CashTransactionCreateManyOrdersInputEnvelope
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type ZoneUpdateOneWithoutDeliveryOrdersNestedInput = {
    create?: XOR<ZoneCreateWithoutDeliveryOrdersInput, ZoneUncheckedCreateWithoutDeliveryOrdersInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutDeliveryOrdersInput
    upsert?: ZoneUpsertWithoutDeliveryOrdersInput
    disconnect?: ZoneWhereInput | boolean
    delete?: ZoneWhereInput | boolean
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutDeliveryOrdersInput, ZoneUpdateWithoutDeliveryOrdersInput>, ZoneUncheckedUpdateWithoutDeliveryOrdersInput>
  }

  export type ZoneUpdateOneWithoutPickupOrdersNestedInput = {
    create?: XOR<ZoneCreateWithoutPickupOrdersInput, ZoneUncheckedCreateWithoutPickupOrdersInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutPickupOrdersInput
    upsert?: ZoneUpsertWithoutPickupOrdersInput
    disconnect?: ZoneWhereInput | boolean
    delete?: ZoneWhereInput | boolean
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutPickupOrdersInput, ZoneUpdateWithoutPickupOrdersInput>, ZoneUncheckedUpdateWithoutPickupOrdersInput>
  }

  export type profilesUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: XOR<profilesCreateWithoutOrdersInput, profilesUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: profilesCreateOrConnectWithoutOrdersInput
    upsert?: profilesUpsertWithoutOrdersInput
    connect?: profilesWhereUniqueInput
    update?: XOR<XOR<profilesUpdateToOneWithWhereWithoutOrdersInput, profilesUpdateWithoutOrdersInput>, profilesUncheckedUpdateWithoutOrdersInput>
  }

  export type orderstatusUpdateManyWithoutOrdersNestedInput = {
    create?: XOR<orderstatusCreateWithoutOrdersInput, orderstatusUncheckedCreateWithoutOrdersInput> | orderstatusCreateWithoutOrdersInput[] | orderstatusUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: orderstatusCreateOrConnectWithoutOrdersInput | orderstatusCreateOrConnectWithoutOrdersInput[]
    upsert?: orderstatusUpsertWithWhereUniqueWithoutOrdersInput | orderstatusUpsertWithWhereUniqueWithoutOrdersInput[]
    createMany?: orderstatusCreateManyOrdersInputEnvelope
    set?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    disconnect?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    delete?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    connect?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    update?: orderstatusUpdateWithWhereUniqueWithoutOrdersInput | orderstatusUpdateWithWhereUniqueWithoutOrdersInput[]
    updateMany?: orderstatusUpdateManyWithWhereWithoutOrdersInput | orderstatusUpdateManyWithWhereWithoutOrdersInput[]
    deleteMany?: orderstatusScalarWhereInput | orderstatusScalarWhereInput[]
  }

  export type CashTransactionUpdateManyWithoutOrdersNestedInput = {
    create?: XOR<CashTransactionCreateWithoutOrdersInput, CashTransactionUncheckedCreateWithoutOrdersInput> | CashTransactionCreateWithoutOrdersInput[] | CashTransactionUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutOrdersInput | CashTransactionCreateOrConnectWithoutOrdersInput[]
    upsert?: CashTransactionUpsertWithWhereUniqueWithoutOrdersInput | CashTransactionUpsertWithWhereUniqueWithoutOrdersInput[]
    createMany?: CashTransactionCreateManyOrdersInputEnvelope
    set?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    disconnect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    delete?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    update?: CashTransactionUpdateWithWhereUniqueWithoutOrdersInput | CashTransactionUpdateWithWhereUniqueWithoutOrdersInput[]
    updateMany?: CashTransactionUpdateManyWithWhereWithoutOrdersInput | CashTransactionUpdateManyWithWhereWithoutOrdersInput[]
    deleteMany?: CashTransactionScalarWhereInput | CashTransactionScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type orderstatusUncheckedUpdateManyWithoutOrdersNestedInput = {
    create?: XOR<orderstatusCreateWithoutOrdersInput, orderstatusUncheckedCreateWithoutOrdersInput> | orderstatusCreateWithoutOrdersInput[] | orderstatusUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: orderstatusCreateOrConnectWithoutOrdersInput | orderstatusCreateOrConnectWithoutOrdersInput[]
    upsert?: orderstatusUpsertWithWhereUniqueWithoutOrdersInput | orderstatusUpsertWithWhereUniqueWithoutOrdersInput[]
    createMany?: orderstatusCreateManyOrdersInputEnvelope
    set?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    disconnect?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    delete?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    connect?: orderstatusWhereUniqueInput | orderstatusWhereUniqueInput[]
    update?: orderstatusUpdateWithWhereUniqueWithoutOrdersInput | orderstatusUpdateWithWhereUniqueWithoutOrdersInput[]
    updateMany?: orderstatusUpdateManyWithWhereWithoutOrdersInput | orderstatusUpdateManyWithWhereWithoutOrdersInput[]
    deleteMany?: orderstatusScalarWhereInput | orderstatusScalarWhereInput[]
  }

  export type CashTransactionUncheckedUpdateManyWithoutOrdersNestedInput = {
    create?: XOR<CashTransactionCreateWithoutOrdersInput, CashTransactionUncheckedCreateWithoutOrdersInput> | CashTransactionCreateWithoutOrdersInput[] | CashTransactionUncheckedCreateWithoutOrdersInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutOrdersInput | CashTransactionCreateOrConnectWithoutOrdersInput[]
    upsert?: CashTransactionUpsertWithWhereUniqueWithoutOrdersInput | CashTransactionUpsertWithWhereUniqueWithoutOrdersInput[]
    createMany?: CashTransactionCreateManyOrdersInputEnvelope
    set?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    disconnect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    delete?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    update?: CashTransactionUpdateWithWhereUniqueWithoutOrdersInput | CashTransactionUpdateWithWhereUniqueWithoutOrdersInput[]
    updateMany?: CashTransactionUpdateManyWithWhereWithoutOrdersInput | CashTransactionUpdateManyWithWhereWithoutOrdersInput[]
    deleteMany?: CashTransactionScalarWhereInput | CashTransactionScalarWhereInput[]
  }

  export type ordersCreateNestedOneWithoutOrderstatusInput = {
    create?: XOR<ordersCreateWithoutOrderstatusInput, ordersUncheckedCreateWithoutOrderstatusInput>
    connectOrCreate?: ordersCreateOrConnectWithoutOrderstatusInput
    connect?: ordersWhereUniqueInput
  }

  export type ordersUpdateOneWithoutOrderstatusNestedInput = {
    create?: XOR<ordersCreateWithoutOrderstatusInput, ordersUncheckedCreateWithoutOrderstatusInput>
    connectOrCreate?: ordersCreateOrConnectWithoutOrderstatusInput
    upsert?: ordersUpsertWithoutOrderstatusInput
    disconnect?: ordersWhereInput | boolean
    delete?: ordersWhereInput | boolean
    connect?: ordersWhereUniqueInput
    update?: XOR<XOR<ordersUpdateToOneWithWhereWithoutOrderstatusInput, ordersUpdateWithoutOrderstatusInput>, ordersUncheckedUpdateWithoutOrderstatusInput>
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type ordersCreateNestedManyWithoutProfilesInput = {
    create?: XOR<ordersCreateWithoutProfilesInput, ordersUncheckedCreateWithoutProfilesInput> | ordersCreateWithoutProfilesInput[] | ordersUncheckedCreateWithoutProfilesInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutProfilesInput | ordersCreateOrConnectWithoutProfilesInput[]
    createMany?: ordersCreateManyProfilesInputEnvelope
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
  }

  export type CashTransactionCreateNestedManyWithoutDriverInput = {
    create?: XOR<CashTransactionCreateWithoutDriverInput, CashTransactionUncheckedCreateWithoutDriverInput> | CashTransactionCreateWithoutDriverInput[] | CashTransactionUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutDriverInput | CashTransactionCreateOrConnectWithoutDriverInput[]
    createMany?: CashTransactionCreateManyDriverInputEnvelope
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
  }

  export type ordersUncheckedCreateNestedManyWithoutProfilesInput = {
    create?: XOR<ordersCreateWithoutProfilesInput, ordersUncheckedCreateWithoutProfilesInput> | ordersCreateWithoutProfilesInput[] | ordersUncheckedCreateWithoutProfilesInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutProfilesInput | ordersCreateOrConnectWithoutProfilesInput[]
    createMany?: ordersCreateManyProfilesInputEnvelope
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
  }

  export type CashTransactionUncheckedCreateNestedManyWithoutDriverInput = {
    create?: XOR<CashTransactionCreateWithoutDriverInput, CashTransactionUncheckedCreateWithoutDriverInput> | CashTransactionCreateWithoutDriverInput[] | CashTransactionUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutDriverInput | CashTransactionCreateOrConnectWithoutDriverInput[]
    createMany?: CashTransactionCreateManyDriverInputEnvelope
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
  }

  export type ordersUpdateManyWithoutProfilesNestedInput = {
    create?: XOR<ordersCreateWithoutProfilesInput, ordersUncheckedCreateWithoutProfilesInput> | ordersCreateWithoutProfilesInput[] | ordersUncheckedCreateWithoutProfilesInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutProfilesInput | ordersCreateOrConnectWithoutProfilesInput[]
    upsert?: ordersUpsertWithWhereUniqueWithoutProfilesInput | ordersUpsertWithWhereUniqueWithoutProfilesInput[]
    createMany?: ordersCreateManyProfilesInputEnvelope
    set?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    disconnect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    delete?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    update?: ordersUpdateWithWhereUniqueWithoutProfilesInput | ordersUpdateWithWhereUniqueWithoutProfilesInput[]
    updateMany?: ordersUpdateManyWithWhereWithoutProfilesInput | ordersUpdateManyWithWhereWithoutProfilesInput[]
    deleteMany?: ordersScalarWhereInput | ordersScalarWhereInput[]
  }

  export type CashTransactionUpdateManyWithoutDriverNestedInput = {
    create?: XOR<CashTransactionCreateWithoutDriverInput, CashTransactionUncheckedCreateWithoutDriverInput> | CashTransactionCreateWithoutDriverInput[] | CashTransactionUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutDriverInput | CashTransactionCreateOrConnectWithoutDriverInput[]
    upsert?: CashTransactionUpsertWithWhereUniqueWithoutDriverInput | CashTransactionUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: CashTransactionCreateManyDriverInputEnvelope
    set?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    disconnect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    delete?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    update?: CashTransactionUpdateWithWhereUniqueWithoutDriverInput | CashTransactionUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: CashTransactionUpdateManyWithWhereWithoutDriverInput | CashTransactionUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: CashTransactionScalarWhereInput | CashTransactionScalarWhereInput[]
  }

  export type ordersUncheckedUpdateManyWithoutProfilesNestedInput = {
    create?: XOR<ordersCreateWithoutProfilesInput, ordersUncheckedCreateWithoutProfilesInput> | ordersCreateWithoutProfilesInput[] | ordersUncheckedCreateWithoutProfilesInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutProfilesInput | ordersCreateOrConnectWithoutProfilesInput[]
    upsert?: ordersUpsertWithWhereUniqueWithoutProfilesInput | ordersUpsertWithWhereUniqueWithoutProfilesInput[]
    createMany?: ordersCreateManyProfilesInputEnvelope
    set?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    disconnect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    delete?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    update?: ordersUpdateWithWhereUniqueWithoutProfilesInput | ordersUpdateWithWhereUniqueWithoutProfilesInput[]
    updateMany?: ordersUpdateManyWithWhereWithoutProfilesInput | ordersUpdateManyWithWhereWithoutProfilesInput[]
    deleteMany?: ordersScalarWhereInput | ordersScalarWhereInput[]
  }

  export type CashTransactionUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: XOR<CashTransactionCreateWithoutDriverInput, CashTransactionUncheckedCreateWithoutDriverInput> | CashTransactionCreateWithoutDriverInput[] | CashTransactionUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: CashTransactionCreateOrConnectWithoutDriverInput | CashTransactionCreateOrConnectWithoutDriverInput[]
    upsert?: CashTransactionUpsertWithWhereUniqueWithoutDriverInput | CashTransactionUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: CashTransactionCreateManyDriverInputEnvelope
    set?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    disconnect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    delete?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    connect?: CashTransactionWhereUniqueInput | CashTransactionWhereUniqueInput[]
    update?: CashTransactionUpdateWithWhereUniqueWithoutDriverInput | CashTransactionUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: CashTransactionUpdateManyWithWhereWithoutDriverInput | CashTransactionUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: CashTransactionScalarWhereInput | CashTransactionScalarWhereInput[]
  }

  export type PincodeCreateNestedManyWithoutZoneInput = {
    create?: XOR<PincodeCreateWithoutZoneInput, PincodeUncheckedCreateWithoutZoneInput> | PincodeCreateWithoutZoneInput[] | PincodeUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: PincodeCreateOrConnectWithoutZoneInput | PincodeCreateOrConnectWithoutZoneInput[]
    createMany?: PincodeCreateManyZoneInputEnvelope
    connect?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
  }

  export type ordersCreateNestedManyWithoutDeliveryZoneInput = {
    create?: XOR<ordersCreateWithoutDeliveryZoneInput, ordersUncheckedCreateWithoutDeliveryZoneInput> | ordersCreateWithoutDeliveryZoneInput[] | ordersUncheckedCreateWithoutDeliveryZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutDeliveryZoneInput | ordersCreateOrConnectWithoutDeliveryZoneInput[]
    createMany?: ordersCreateManyDeliveryZoneInputEnvelope
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
  }

  export type ordersCreateNestedManyWithoutPickupZoneInput = {
    create?: XOR<ordersCreateWithoutPickupZoneInput, ordersUncheckedCreateWithoutPickupZoneInput> | ordersCreateWithoutPickupZoneInput[] | ordersUncheckedCreateWithoutPickupZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutPickupZoneInput | ordersCreateOrConnectWithoutPickupZoneInput[]
    createMany?: ordersCreateManyPickupZoneInputEnvelope
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
  }

  export type PincodeUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<PincodeCreateWithoutZoneInput, PincodeUncheckedCreateWithoutZoneInput> | PincodeCreateWithoutZoneInput[] | PincodeUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: PincodeCreateOrConnectWithoutZoneInput | PincodeCreateOrConnectWithoutZoneInput[]
    createMany?: PincodeCreateManyZoneInputEnvelope
    connect?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
  }

  export type ordersUncheckedCreateNestedManyWithoutDeliveryZoneInput = {
    create?: XOR<ordersCreateWithoutDeliveryZoneInput, ordersUncheckedCreateWithoutDeliveryZoneInput> | ordersCreateWithoutDeliveryZoneInput[] | ordersUncheckedCreateWithoutDeliveryZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutDeliveryZoneInput | ordersCreateOrConnectWithoutDeliveryZoneInput[]
    createMany?: ordersCreateManyDeliveryZoneInputEnvelope
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
  }

  export type ordersUncheckedCreateNestedManyWithoutPickupZoneInput = {
    create?: XOR<ordersCreateWithoutPickupZoneInput, ordersUncheckedCreateWithoutPickupZoneInput> | ordersCreateWithoutPickupZoneInput[] | ordersUncheckedCreateWithoutPickupZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutPickupZoneInput | ordersCreateOrConnectWithoutPickupZoneInput[]
    createMany?: ordersCreateManyPickupZoneInputEnvelope
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
  }

  export type PincodeUpdateManyWithoutZoneNestedInput = {
    create?: XOR<PincodeCreateWithoutZoneInput, PincodeUncheckedCreateWithoutZoneInput> | PincodeCreateWithoutZoneInput[] | PincodeUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: PincodeCreateOrConnectWithoutZoneInput | PincodeCreateOrConnectWithoutZoneInput[]
    upsert?: PincodeUpsertWithWhereUniqueWithoutZoneInput | PincodeUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: PincodeCreateManyZoneInputEnvelope
    set?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    disconnect?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    delete?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    connect?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    update?: PincodeUpdateWithWhereUniqueWithoutZoneInput | PincodeUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: PincodeUpdateManyWithWhereWithoutZoneInput | PincodeUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: PincodeScalarWhereInput | PincodeScalarWhereInput[]
  }

  export type ordersUpdateManyWithoutDeliveryZoneNestedInput = {
    create?: XOR<ordersCreateWithoutDeliveryZoneInput, ordersUncheckedCreateWithoutDeliveryZoneInput> | ordersCreateWithoutDeliveryZoneInput[] | ordersUncheckedCreateWithoutDeliveryZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutDeliveryZoneInput | ordersCreateOrConnectWithoutDeliveryZoneInput[]
    upsert?: ordersUpsertWithWhereUniqueWithoutDeliveryZoneInput | ordersUpsertWithWhereUniqueWithoutDeliveryZoneInput[]
    createMany?: ordersCreateManyDeliveryZoneInputEnvelope
    set?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    disconnect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    delete?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    update?: ordersUpdateWithWhereUniqueWithoutDeliveryZoneInput | ordersUpdateWithWhereUniqueWithoutDeliveryZoneInput[]
    updateMany?: ordersUpdateManyWithWhereWithoutDeliveryZoneInput | ordersUpdateManyWithWhereWithoutDeliveryZoneInput[]
    deleteMany?: ordersScalarWhereInput | ordersScalarWhereInput[]
  }

  export type ordersUpdateManyWithoutPickupZoneNestedInput = {
    create?: XOR<ordersCreateWithoutPickupZoneInput, ordersUncheckedCreateWithoutPickupZoneInput> | ordersCreateWithoutPickupZoneInput[] | ordersUncheckedCreateWithoutPickupZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutPickupZoneInput | ordersCreateOrConnectWithoutPickupZoneInput[]
    upsert?: ordersUpsertWithWhereUniqueWithoutPickupZoneInput | ordersUpsertWithWhereUniqueWithoutPickupZoneInput[]
    createMany?: ordersCreateManyPickupZoneInputEnvelope
    set?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    disconnect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    delete?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    update?: ordersUpdateWithWhereUniqueWithoutPickupZoneInput | ordersUpdateWithWhereUniqueWithoutPickupZoneInput[]
    updateMany?: ordersUpdateManyWithWhereWithoutPickupZoneInput | ordersUpdateManyWithWhereWithoutPickupZoneInput[]
    deleteMany?: ordersScalarWhereInput | ordersScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PincodeUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<PincodeCreateWithoutZoneInput, PincodeUncheckedCreateWithoutZoneInput> | PincodeCreateWithoutZoneInput[] | PincodeUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: PincodeCreateOrConnectWithoutZoneInput | PincodeCreateOrConnectWithoutZoneInput[]
    upsert?: PincodeUpsertWithWhereUniqueWithoutZoneInput | PincodeUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: PincodeCreateManyZoneInputEnvelope
    set?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    disconnect?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    delete?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    connect?: PincodeWhereUniqueInput | PincodeWhereUniqueInput[]
    update?: PincodeUpdateWithWhereUniqueWithoutZoneInput | PincodeUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: PincodeUpdateManyWithWhereWithoutZoneInput | PincodeUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: PincodeScalarWhereInput | PincodeScalarWhereInput[]
  }

  export type ordersUncheckedUpdateManyWithoutDeliveryZoneNestedInput = {
    create?: XOR<ordersCreateWithoutDeliveryZoneInput, ordersUncheckedCreateWithoutDeliveryZoneInput> | ordersCreateWithoutDeliveryZoneInput[] | ordersUncheckedCreateWithoutDeliveryZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutDeliveryZoneInput | ordersCreateOrConnectWithoutDeliveryZoneInput[]
    upsert?: ordersUpsertWithWhereUniqueWithoutDeliveryZoneInput | ordersUpsertWithWhereUniqueWithoutDeliveryZoneInput[]
    createMany?: ordersCreateManyDeliveryZoneInputEnvelope
    set?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    disconnect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    delete?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    update?: ordersUpdateWithWhereUniqueWithoutDeliveryZoneInput | ordersUpdateWithWhereUniqueWithoutDeliveryZoneInput[]
    updateMany?: ordersUpdateManyWithWhereWithoutDeliveryZoneInput | ordersUpdateManyWithWhereWithoutDeliveryZoneInput[]
    deleteMany?: ordersScalarWhereInput | ordersScalarWhereInput[]
  }

  export type ordersUncheckedUpdateManyWithoutPickupZoneNestedInput = {
    create?: XOR<ordersCreateWithoutPickupZoneInput, ordersUncheckedCreateWithoutPickupZoneInput> | ordersCreateWithoutPickupZoneInput[] | ordersUncheckedCreateWithoutPickupZoneInput[]
    connectOrCreate?: ordersCreateOrConnectWithoutPickupZoneInput | ordersCreateOrConnectWithoutPickupZoneInput[]
    upsert?: ordersUpsertWithWhereUniqueWithoutPickupZoneInput | ordersUpsertWithWhereUniqueWithoutPickupZoneInput[]
    createMany?: ordersCreateManyPickupZoneInputEnvelope
    set?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    disconnect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    delete?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    connect?: ordersWhereUniqueInput | ordersWhereUniqueInput[]
    update?: ordersUpdateWithWhereUniqueWithoutPickupZoneInput | ordersUpdateWithWhereUniqueWithoutPickupZoneInput[]
    updateMany?: ordersUpdateManyWithWhereWithoutPickupZoneInput | ordersUpdateManyWithWhereWithoutPickupZoneInput[]
    deleteMany?: ordersScalarWhereInput | ordersScalarWhereInput[]
  }

  export type ZoneCreateNestedOneWithoutPincodesInput = {
    create?: XOR<ZoneCreateWithoutPincodesInput, ZoneUncheckedCreateWithoutPincodesInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutPincodesInput
    connect?: ZoneWhereUniqueInput
  }

  export type ZoneUpdateOneRequiredWithoutPincodesNestedInput = {
    create?: XOR<ZoneCreateWithoutPincodesInput, ZoneUncheckedCreateWithoutPincodesInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutPincodesInput
    upsert?: ZoneUpsertWithoutPincodesInput
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutPincodesInput, ZoneUpdateWithoutPincodesInput>, ZoneUncheckedUpdateWithoutPincodesInput>
  }

  export type ordersCreateNestedOneWithoutCashTransactionsInput = {
    create?: XOR<ordersCreateWithoutCashTransactionsInput, ordersUncheckedCreateWithoutCashTransactionsInput>
    connectOrCreate?: ordersCreateOrConnectWithoutCashTransactionsInput
    connect?: ordersWhereUniqueInput
  }

  export type profilesCreateNestedOneWithoutCashTransactionsInput = {
    create?: XOR<profilesCreateWithoutCashTransactionsInput, profilesUncheckedCreateWithoutCashTransactionsInput>
    connectOrCreate?: profilesCreateOrConnectWithoutCashTransactionsInput
    connect?: profilesWhereUniqueInput
  }

  export type EnumCashTransactionStatusFieldUpdateOperationsInput = {
    set?: $Enums.CashTransactionStatus
  }

  export type ordersUpdateOneRequiredWithoutCashTransactionsNestedInput = {
    create?: XOR<ordersCreateWithoutCashTransactionsInput, ordersUncheckedCreateWithoutCashTransactionsInput>
    connectOrCreate?: ordersCreateOrConnectWithoutCashTransactionsInput
    upsert?: ordersUpsertWithoutCashTransactionsInput
    connect?: ordersWhereUniqueInput
    update?: XOR<XOR<ordersUpdateToOneWithWhereWithoutCashTransactionsInput, ordersUpdateWithoutCashTransactionsInput>, ordersUncheckedUpdateWithoutCashTransactionsInput>
  }

  export type profilesUpdateOneRequiredWithoutCashTransactionsNestedInput = {
    create?: XOR<profilesCreateWithoutCashTransactionsInput, profilesUncheckedCreateWithoutCashTransactionsInput>
    connectOrCreate?: profilesCreateOrConnectWithoutCashTransactionsInput
    upsert?: profilesUpsertWithoutCashTransactionsInput
    connect?: profilesWhereUniqueInput
    update?: XOR<XOR<profilesUpdateToOneWithWhereWithoutCashTransactionsInput, profilesUpdateWithoutCashTransactionsInput>, profilesUncheckedUpdateWithoutCashTransactionsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedEnumCashTransactionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CashTransactionStatus | EnumCashTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCashTransactionStatusFilter<$PrismaModel> | $Enums.CashTransactionStatus
  }

  export type NestedEnumCashTransactionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CashTransactionStatus | EnumCashTransactionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CashTransactionStatus[] | ListEnumCashTransactionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCashTransactionStatusWithAggregatesFilter<$PrismaModel> | $Enums.CashTransactionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCashTransactionStatusFilter<$PrismaModel>
    _max?: NestedEnumCashTransactionStatusFilter<$PrismaModel>
  }

  export type ZoneCreateWithoutDeliveryOrdersInput = {
    name: string
    partner: string
    pincodes?: PincodeCreateNestedManyWithoutZoneInput
    pickupOrders?: ordersCreateNestedManyWithoutPickupZoneInput
  }

  export type ZoneUncheckedCreateWithoutDeliveryOrdersInput = {
    id?: number
    name: string
    partner: string
    pincodes?: PincodeUncheckedCreateNestedManyWithoutZoneInput
    pickupOrders?: ordersUncheckedCreateNestedManyWithoutPickupZoneInput
  }

  export type ZoneCreateOrConnectWithoutDeliveryOrdersInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutDeliveryOrdersInput, ZoneUncheckedCreateWithoutDeliveryOrdersInput>
  }

  export type ZoneCreateWithoutPickupOrdersInput = {
    name: string
    partner: string
    pincodes?: PincodeCreateNestedManyWithoutZoneInput
    deliveryOrders?: ordersCreateNestedManyWithoutDeliveryZoneInput
  }

  export type ZoneUncheckedCreateWithoutPickupOrdersInput = {
    id?: number
    name: string
    partner: string
    pincodes?: PincodeUncheckedCreateNestedManyWithoutZoneInput
    deliveryOrders?: ordersUncheckedCreateNestedManyWithoutDeliveryZoneInput
  }

  export type ZoneCreateOrConnectWithoutPickupOrdersInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutPickupOrdersInput, ZoneUncheckedCreateWithoutPickupOrdersInput>
  }

  export type profilesCreateWithoutOrdersInput = {
    id?: string
    created_at?: Date | string | null
    full_name?: string | null
    avatar_url?: string | null
    role?: string | null
    phone?: string | null
    password?: string | null
    cashTransactions?: CashTransactionCreateNestedManyWithoutDriverInput
  }

  export type profilesUncheckedCreateWithoutOrdersInput = {
    id?: string
    created_at?: Date | string | null
    full_name?: string | null
    avatar_url?: string | null
    role?: string | null
    phone?: string | null
    password?: string | null
    cashTransactions?: CashTransactionUncheckedCreateNestedManyWithoutDriverInput
  }

  export type profilesCreateOrConnectWithoutOrdersInput = {
    where: profilesWhereUniqueInput
    create: XOR<profilesCreateWithoutOrdersInput, profilesUncheckedCreateWithoutOrdersInput>
  }

  export type orderstatusCreateWithoutOrdersInput = {
    id?: string
    status: string
    created_at?: Date | string | null
    updated_at?: Date | string | null
    description?: string | null
  }

  export type orderstatusUncheckedCreateWithoutOrdersInput = {
    id?: string
    status: string
    created_at?: Date | string | null
    updated_at?: Date | string | null
    description?: string | null
  }

  export type orderstatusCreateOrConnectWithoutOrdersInput = {
    where: orderstatusWhereUniqueInput
    create: XOR<orderstatusCreateWithoutOrdersInput, orderstatusUncheckedCreateWithoutOrdersInput>
  }

  export type orderstatusCreateManyOrdersInputEnvelope = {
    data: orderstatusCreateManyOrdersInput | orderstatusCreateManyOrdersInput[]
    skipDuplicates?: boolean
  }

  export type CashTransactionCreateWithoutOrdersInput = {
    id?: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
    driver: profilesCreateNestedOneWithoutCashTransactionsInput
  }

  export type CashTransactionUncheckedCreateWithoutOrdersInput = {
    id?: string
    driverId: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
  }

  export type CashTransactionCreateOrConnectWithoutOrdersInput = {
    where: CashTransactionWhereUniqueInput
    create: XOR<CashTransactionCreateWithoutOrdersInput, CashTransactionUncheckedCreateWithoutOrdersInput>
  }

  export type CashTransactionCreateManyOrdersInputEnvelope = {
    data: CashTransactionCreateManyOrdersInput | CashTransactionCreateManyOrdersInput[]
    skipDuplicates?: boolean
  }

  export type ZoneUpsertWithoutDeliveryOrdersInput = {
    update: XOR<ZoneUpdateWithoutDeliveryOrdersInput, ZoneUncheckedUpdateWithoutDeliveryOrdersInput>
    create: XOR<ZoneCreateWithoutDeliveryOrdersInput, ZoneUncheckedCreateWithoutDeliveryOrdersInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutDeliveryOrdersInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutDeliveryOrdersInput, ZoneUncheckedUpdateWithoutDeliveryOrdersInput>
  }

  export type ZoneUpdateWithoutDeliveryOrdersInput = {
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    pincodes?: PincodeUpdateManyWithoutZoneNestedInput
    pickupOrders?: ordersUpdateManyWithoutPickupZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutDeliveryOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    pincodes?: PincodeUncheckedUpdateManyWithoutZoneNestedInput
    pickupOrders?: ordersUncheckedUpdateManyWithoutPickupZoneNestedInput
  }

  export type ZoneUpsertWithoutPickupOrdersInput = {
    update: XOR<ZoneUpdateWithoutPickupOrdersInput, ZoneUncheckedUpdateWithoutPickupOrdersInput>
    create: XOR<ZoneCreateWithoutPickupOrdersInput, ZoneUncheckedCreateWithoutPickupOrdersInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutPickupOrdersInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutPickupOrdersInput, ZoneUncheckedUpdateWithoutPickupOrdersInput>
  }

  export type ZoneUpdateWithoutPickupOrdersInput = {
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    pincodes?: PincodeUpdateManyWithoutZoneNestedInput
    deliveryOrders?: ordersUpdateManyWithoutDeliveryZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutPickupOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    pincodes?: PincodeUncheckedUpdateManyWithoutZoneNestedInput
    deliveryOrders?: ordersUncheckedUpdateManyWithoutDeliveryZoneNestedInput
  }

  export type profilesUpsertWithoutOrdersInput = {
    update: XOR<profilesUpdateWithoutOrdersInput, profilesUncheckedUpdateWithoutOrdersInput>
    create: XOR<profilesCreateWithoutOrdersInput, profilesUncheckedCreateWithoutOrdersInput>
    where?: profilesWhereInput
  }

  export type profilesUpdateToOneWithWhereWithoutOrdersInput = {
    where?: profilesWhereInput
    data: XOR<profilesUpdateWithoutOrdersInput, profilesUncheckedUpdateWithoutOrdersInput>
  }

  export type profilesUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cashTransactions?: CashTransactionUpdateManyWithoutDriverNestedInput
  }

  export type profilesUncheckedUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    cashTransactions?: CashTransactionUncheckedUpdateManyWithoutDriverNestedInput
  }

  export type orderstatusUpsertWithWhereUniqueWithoutOrdersInput = {
    where: orderstatusWhereUniqueInput
    update: XOR<orderstatusUpdateWithoutOrdersInput, orderstatusUncheckedUpdateWithoutOrdersInput>
    create: XOR<orderstatusCreateWithoutOrdersInput, orderstatusUncheckedCreateWithoutOrdersInput>
  }

  export type orderstatusUpdateWithWhereUniqueWithoutOrdersInput = {
    where: orderstatusWhereUniqueInput
    data: XOR<orderstatusUpdateWithoutOrdersInput, orderstatusUncheckedUpdateWithoutOrdersInput>
  }

  export type orderstatusUpdateManyWithWhereWithoutOrdersInput = {
    where: orderstatusScalarWhereInput
    data: XOR<orderstatusUpdateManyMutationInput, orderstatusUncheckedUpdateManyWithoutOrdersInput>
  }

  export type orderstatusScalarWhereInput = {
    AND?: orderstatusScalarWhereInput | orderstatusScalarWhereInput[]
    OR?: orderstatusScalarWhereInput[]
    NOT?: orderstatusScalarWhereInput | orderstatusScalarWhereInput[]
    id?: UuidFilter<"orderstatus"> | string
    order_id?: StringNullableFilter<"orderstatus"> | string | null
    status?: StringFilter<"orderstatus"> | string
    created_at?: DateTimeNullableFilter<"orderstatus"> | Date | string | null
    updated_at?: DateTimeNullableFilter<"orderstatus"> | Date | string | null
    description?: StringNullableFilter<"orderstatus"> | string | null
  }

  export type CashTransactionUpsertWithWhereUniqueWithoutOrdersInput = {
    where: CashTransactionWhereUniqueInput
    update: XOR<CashTransactionUpdateWithoutOrdersInput, CashTransactionUncheckedUpdateWithoutOrdersInput>
    create: XOR<CashTransactionCreateWithoutOrdersInput, CashTransactionUncheckedCreateWithoutOrdersInput>
  }

  export type CashTransactionUpdateWithWhereUniqueWithoutOrdersInput = {
    where: CashTransactionWhereUniqueInput
    data: XOR<CashTransactionUpdateWithoutOrdersInput, CashTransactionUncheckedUpdateWithoutOrdersInput>
  }

  export type CashTransactionUpdateManyWithWhereWithoutOrdersInput = {
    where: CashTransactionScalarWhereInput
    data: XOR<CashTransactionUpdateManyMutationInput, CashTransactionUncheckedUpdateManyWithoutOrdersInput>
  }

  export type CashTransactionScalarWhereInput = {
    AND?: CashTransactionScalarWhereInput | CashTransactionScalarWhereInput[]
    OR?: CashTransactionScalarWhereInput[]
    NOT?: CashTransactionScalarWhereInput | CashTransactionScalarWhereInput[]
    id?: UuidFilter<"CashTransaction"> | string
    orderId?: StringFilter<"CashTransaction"> | string
    driverId?: UuidFilter<"CashTransaction"> | string
    amount?: DecimalFilter<"CashTransaction"> | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFilter<"CashTransaction"> | $Enums.CashTransactionStatus
    paymentTime?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    transferTime?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    created_at?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
    updated_at?: DateTimeNullableFilter<"CashTransaction"> | Date | string | null
  }

  export type ordersCreateWithoutOrderstatusInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    deliveryZone?: ZoneCreateNestedOneWithoutDeliveryOrdersInput
    pickupZone?: ZoneCreateNestedOneWithoutPickupOrdersInput
    profiles: profilesCreateNestedOneWithoutOrdersInput
    cashTransactions?: CashTransactionCreateNestedManyWithoutOrdersInput
  }

  export type ordersUncheckedCreateWithoutOrderstatusInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    cashTransactions?: CashTransactionUncheckedCreateNestedManyWithoutOrdersInput
  }

  export type ordersCreateOrConnectWithoutOrderstatusInput = {
    where: ordersWhereUniqueInput
    create: XOR<ordersCreateWithoutOrderstatusInput, ordersUncheckedCreateWithoutOrderstatusInput>
  }

  export type ordersUpsertWithoutOrderstatusInput = {
    update: XOR<ordersUpdateWithoutOrderstatusInput, ordersUncheckedUpdateWithoutOrderstatusInput>
    create: XOR<ordersCreateWithoutOrderstatusInput, ordersUncheckedCreateWithoutOrderstatusInput>
    where?: ordersWhereInput
  }

  export type ordersUpdateToOneWithWhereWithoutOrderstatusInput = {
    where?: ordersWhereInput
    data: XOR<ordersUpdateWithoutOrderstatusInput, ordersUncheckedUpdateWithoutOrderstatusInput>
  }

  export type ordersUpdateWithoutOrderstatusInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deliveryZone?: ZoneUpdateOneWithoutDeliveryOrdersNestedInput
    pickupZone?: ZoneUpdateOneWithoutPickupOrdersNestedInput
    profiles?: profilesUpdateOneRequiredWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateWithoutOrderstatusInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    cashTransactions?: CashTransactionUncheckedUpdateManyWithoutOrdersNestedInput
  }

  export type ordersCreateWithoutProfilesInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    deliveryZone?: ZoneCreateNestedOneWithoutDeliveryOrdersInput
    pickupZone?: ZoneCreateNestedOneWithoutPickupOrdersInput
    orderstatus?: orderstatusCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionCreateNestedManyWithoutOrdersInput
  }

  export type ordersUncheckedCreateWithoutProfilesInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    orderstatus?: orderstatusUncheckedCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionUncheckedCreateNestedManyWithoutOrdersInput
  }

  export type ordersCreateOrConnectWithoutProfilesInput = {
    where: ordersWhereUniqueInput
    create: XOR<ordersCreateWithoutProfilesInput, ordersUncheckedCreateWithoutProfilesInput>
  }

  export type ordersCreateManyProfilesInputEnvelope = {
    data: ordersCreateManyProfilesInput | ordersCreateManyProfilesInput[]
    skipDuplicates?: boolean
  }

  export type CashTransactionCreateWithoutDriverInput = {
    id?: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
    orders: ordersCreateNestedOneWithoutCashTransactionsInput
  }

  export type CashTransactionUncheckedCreateWithoutDriverInput = {
    id?: string
    orderId: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
  }

  export type CashTransactionCreateOrConnectWithoutDriverInput = {
    where: CashTransactionWhereUniqueInput
    create: XOR<CashTransactionCreateWithoutDriverInput, CashTransactionUncheckedCreateWithoutDriverInput>
  }

  export type CashTransactionCreateManyDriverInputEnvelope = {
    data: CashTransactionCreateManyDriverInput | CashTransactionCreateManyDriverInput[]
    skipDuplicates?: boolean
  }

  export type ordersUpsertWithWhereUniqueWithoutProfilesInput = {
    where: ordersWhereUniqueInput
    update: XOR<ordersUpdateWithoutProfilesInput, ordersUncheckedUpdateWithoutProfilesInput>
    create: XOR<ordersCreateWithoutProfilesInput, ordersUncheckedCreateWithoutProfilesInput>
  }

  export type ordersUpdateWithWhereUniqueWithoutProfilesInput = {
    where: ordersWhereUniqueInput
    data: XOR<ordersUpdateWithoutProfilesInput, ordersUncheckedUpdateWithoutProfilesInput>
  }

  export type ordersUpdateManyWithWhereWithoutProfilesInput = {
    where: ordersScalarWhereInput
    data: XOR<ordersUpdateManyMutationInput, ordersUncheckedUpdateManyWithoutProfilesInput>
  }

  export type ordersScalarWhereInput = {
    AND?: ordersScalarWhereInput | ordersScalarWhereInput[]
    OR?: ordersScalarWhereInput[]
    NOT?: ordersScalarWhereInput | ordersScalarWhereInput[]
    id?: StringFilter<"orders"> | string
    created_at?: DateTimeNullableFilter<"orders"> | Date | string | null
    pickup_location?: StringFilter<"orders"> | string
    delivery_location?: StringFilter<"orders"> | string
    sender_name?: StringFilter<"orders"> | string
    sender_phone?: StringFilter<"orders"> | string
    sender_email?: StringNullableFilter<"orders"> | string | null
    sender_address?: StringFilter<"orders"> | string
    receiver_name?: StringFilter<"orders"> | string
    receiver_phone?: StringFilter<"orders"> | string
    receiver_email?: StringNullableFilter<"orders"> | string | null
    package_type?: StringFilter<"orders"> | string
    package_weight_category?: StringFilter<"orders"> | string
    package_weight?: DecimalFilter<"orders"> | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: JsonNullableFilter<"orders">
    package_dimension_ft?: JsonNullableFilter<"orders">
    package_measure_unit?: StringFilter<"orders"> | string
    package_contains?: StringNullableFilter<"orders"> | string | null
    package_value?: DecimalFilter<"orders"> | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFilter<"orders"> | Date | string
    schedule_pickup_option?: StringFilter<"orders"> | string
    delivery_option?: StringFilter<"orders"> | string
    payment_method?: StringFilter<"orders"> | string
    transaction_id?: StringFilter<"orders"> | string
    status?: StringFilter<"orders"> | string
    receiver_address?: StringFilter<"orders"> | string
    user_id?: UuidFilter<"orders"> | string
    deliveryPartner?: StringNullableFilter<"orders"> | string | null
    deliveryPartnerID?: UuidNullableFilter<"orders"> | string | null
    amount?: DecimalNullableFilter<"orders"> | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: StringNullableFilter<"orders"> | string | null
    otp?: JsonNullableFilter<"orders">
    pickup_pincode?: StringNullableFilter<"orders"> | string | null
    delivery_pincode?: StringNullableFilter<"orders"> | string | null
    pickupZoneId?: IntNullableFilter<"orders"> | number | null
    deliveryZoneId?: IntNullableFilter<"orders"> | number | null
    pickupPartner?: StringNullableFilter<"orders"> | string | null
    cash_collected?: BoolNullableFilter<"orders"> | boolean | null
    pickupPartnerID?: UuidNullableFilter<"orders"> | string | null
    cover_options?: StringNullableFilter<"orders"> | string | null
    need_cover?: BoolNullableFilter<"orders"> | boolean | null
    isSecured?: BoolNullableFilter<"orders"> | boolean | null
  }

  export type CashTransactionUpsertWithWhereUniqueWithoutDriverInput = {
    where: CashTransactionWhereUniqueInput
    update: XOR<CashTransactionUpdateWithoutDriverInput, CashTransactionUncheckedUpdateWithoutDriverInput>
    create: XOR<CashTransactionCreateWithoutDriverInput, CashTransactionUncheckedCreateWithoutDriverInput>
  }

  export type CashTransactionUpdateWithWhereUniqueWithoutDriverInput = {
    where: CashTransactionWhereUniqueInput
    data: XOR<CashTransactionUpdateWithoutDriverInput, CashTransactionUncheckedUpdateWithoutDriverInput>
  }

  export type CashTransactionUpdateManyWithWhereWithoutDriverInput = {
    where: CashTransactionScalarWhereInput
    data: XOR<CashTransactionUpdateManyMutationInput, CashTransactionUncheckedUpdateManyWithoutDriverInput>
  }

  export type PincodeCreateWithoutZoneInput = {
    code: string
  }

  export type PincodeUncheckedCreateWithoutZoneInput = {
    id?: number
    code: string
  }

  export type PincodeCreateOrConnectWithoutZoneInput = {
    where: PincodeWhereUniqueInput
    create: XOR<PincodeCreateWithoutZoneInput, PincodeUncheckedCreateWithoutZoneInput>
  }

  export type PincodeCreateManyZoneInputEnvelope = {
    data: PincodeCreateManyZoneInput | PincodeCreateManyZoneInput[]
    skipDuplicates?: boolean
  }

  export type ordersCreateWithoutDeliveryZoneInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    pickupZone?: ZoneCreateNestedOneWithoutPickupOrdersInput
    profiles: profilesCreateNestedOneWithoutOrdersInput
    orderstatus?: orderstatusCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionCreateNestedManyWithoutOrdersInput
  }

  export type ordersUncheckedCreateWithoutDeliveryZoneInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    orderstatus?: orderstatusUncheckedCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionUncheckedCreateNestedManyWithoutOrdersInput
  }

  export type ordersCreateOrConnectWithoutDeliveryZoneInput = {
    where: ordersWhereUniqueInput
    create: XOR<ordersCreateWithoutDeliveryZoneInput, ordersUncheckedCreateWithoutDeliveryZoneInput>
  }

  export type ordersCreateManyDeliveryZoneInputEnvelope = {
    data: ordersCreateManyDeliveryZoneInput | ordersCreateManyDeliveryZoneInput[]
    skipDuplicates?: boolean
  }

  export type ordersCreateWithoutPickupZoneInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    deliveryZone?: ZoneCreateNestedOneWithoutDeliveryOrdersInput
    profiles: profilesCreateNestedOneWithoutOrdersInput
    orderstatus?: orderstatusCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionCreateNestedManyWithoutOrdersInput
  }

  export type ordersUncheckedCreateWithoutPickupZoneInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    orderstatus?: orderstatusUncheckedCreateNestedManyWithoutOrdersInput
    cashTransactions?: CashTransactionUncheckedCreateNestedManyWithoutOrdersInput
  }

  export type ordersCreateOrConnectWithoutPickupZoneInput = {
    where: ordersWhereUniqueInput
    create: XOR<ordersCreateWithoutPickupZoneInput, ordersUncheckedCreateWithoutPickupZoneInput>
  }

  export type ordersCreateManyPickupZoneInputEnvelope = {
    data: ordersCreateManyPickupZoneInput | ordersCreateManyPickupZoneInput[]
    skipDuplicates?: boolean
  }

  export type PincodeUpsertWithWhereUniqueWithoutZoneInput = {
    where: PincodeWhereUniqueInput
    update: XOR<PincodeUpdateWithoutZoneInput, PincodeUncheckedUpdateWithoutZoneInput>
    create: XOR<PincodeCreateWithoutZoneInput, PincodeUncheckedCreateWithoutZoneInput>
  }

  export type PincodeUpdateWithWhereUniqueWithoutZoneInput = {
    where: PincodeWhereUniqueInput
    data: XOR<PincodeUpdateWithoutZoneInput, PincodeUncheckedUpdateWithoutZoneInput>
  }

  export type PincodeUpdateManyWithWhereWithoutZoneInput = {
    where: PincodeScalarWhereInput
    data: XOR<PincodeUpdateManyMutationInput, PincodeUncheckedUpdateManyWithoutZoneInput>
  }

  export type PincodeScalarWhereInput = {
    AND?: PincodeScalarWhereInput | PincodeScalarWhereInput[]
    OR?: PincodeScalarWhereInput[]
    NOT?: PincodeScalarWhereInput | PincodeScalarWhereInput[]
    id?: IntFilter<"Pincode"> | number
    code?: StringFilter<"Pincode"> | string
    zoneId?: IntFilter<"Pincode"> | number
  }

  export type ordersUpsertWithWhereUniqueWithoutDeliveryZoneInput = {
    where: ordersWhereUniqueInput
    update: XOR<ordersUpdateWithoutDeliveryZoneInput, ordersUncheckedUpdateWithoutDeliveryZoneInput>
    create: XOR<ordersCreateWithoutDeliveryZoneInput, ordersUncheckedCreateWithoutDeliveryZoneInput>
  }

  export type ordersUpdateWithWhereUniqueWithoutDeliveryZoneInput = {
    where: ordersWhereUniqueInput
    data: XOR<ordersUpdateWithoutDeliveryZoneInput, ordersUncheckedUpdateWithoutDeliveryZoneInput>
  }

  export type ordersUpdateManyWithWhereWithoutDeliveryZoneInput = {
    where: ordersScalarWhereInput
    data: XOR<ordersUpdateManyMutationInput, ordersUncheckedUpdateManyWithoutDeliveryZoneInput>
  }

  export type ordersUpsertWithWhereUniqueWithoutPickupZoneInput = {
    where: ordersWhereUniqueInput
    update: XOR<ordersUpdateWithoutPickupZoneInput, ordersUncheckedUpdateWithoutPickupZoneInput>
    create: XOR<ordersCreateWithoutPickupZoneInput, ordersUncheckedCreateWithoutPickupZoneInput>
  }

  export type ordersUpdateWithWhereUniqueWithoutPickupZoneInput = {
    where: ordersWhereUniqueInput
    data: XOR<ordersUpdateWithoutPickupZoneInput, ordersUncheckedUpdateWithoutPickupZoneInput>
  }

  export type ordersUpdateManyWithWhereWithoutPickupZoneInput = {
    where: ordersScalarWhereInput
    data: XOR<ordersUpdateManyMutationInput, ordersUncheckedUpdateManyWithoutPickupZoneInput>
  }

  export type ZoneCreateWithoutPincodesInput = {
    name: string
    partner: string
    deliveryOrders?: ordersCreateNestedManyWithoutDeliveryZoneInput
    pickupOrders?: ordersCreateNestedManyWithoutPickupZoneInput
  }

  export type ZoneUncheckedCreateWithoutPincodesInput = {
    id?: number
    name: string
    partner: string
    deliveryOrders?: ordersUncheckedCreateNestedManyWithoutDeliveryZoneInput
    pickupOrders?: ordersUncheckedCreateNestedManyWithoutPickupZoneInput
  }

  export type ZoneCreateOrConnectWithoutPincodesInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutPincodesInput, ZoneUncheckedCreateWithoutPincodesInput>
  }

  export type ZoneUpsertWithoutPincodesInput = {
    update: XOR<ZoneUpdateWithoutPincodesInput, ZoneUncheckedUpdateWithoutPincodesInput>
    create: XOR<ZoneCreateWithoutPincodesInput, ZoneUncheckedCreateWithoutPincodesInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutPincodesInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutPincodesInput, ZoneUncheckedUpdateWithoutPincodesInput>
  }

  export type ZoneUpdateWithoutPincodesInput = {
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    deliveryOrders?: ordersUpdateManyWithoutDeliveryZoneNestedInput
    pickupOrders?: ordersUpdateManyWithoutPickupZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutPincodesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    partner?: StringFieldUpdateOperationsInput | string
    deliveryOrders?: ordersUncheckedUpdateManyWithoutDeliveryZoneNestedInput
    pickupOrders?: ordersUncheckedUpdateManyWithoutPickupZoneNestedInput
  }

  export type ordersCreateWithoutCashTransactionsInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    deliveryZone?: ZoneCreateNestedOneWithoutDeliveryOrdersInput
    pickupZone?: ZoneCreateNestedOneWithoutPickupOrdersInput
    profiles: profilesCreateNestedOneWithoutOrdersInput
    orderstatus?: orderstatusCreateNestedManyWithoutOrdersInput
  }

  export type ordersUncheckedCreateWithoutCashTransactionsInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
    orderstatus?: orderstatusUncheckedCreateNestedManyWithoutOrdersInput
  }

  export type ordersCreateOrConnectWithoutCashTransactionsInput = {
    where: ordersWhereUniqueInput
    create: XOR<ordersCreateWithoutCashTransactionsInput, ordersUncheckedCreateWithoutCashTransactionsInput>
  }

  export type profilesCreateWithoutCashTransactionsInput = {
    id?: string
    created_at?: Date | string | null
    full_name?: string | null
    avatar_url?: string | null
    role?: string | null
    phone?: string | null
    password?: string | null
    orders?: ordersCreateNestedManyWithoutProfilesInput
  }

  export type profilesUncheckedCreateWithoutCashTransactionsInput = {
    id?: string
    created_at?: Date | string | null
    full_name?: string | null
    avatar_url?: string | null
    role?: string | null
    phone?: string | null
    password?: string | null
    orders?: ordersUncheckedCreateNestedManyWithoutProfilesInput
  }

  export type profilesCreateOrConnectWithoutCashTransactionsInput = {
    where: profilesWhereUniqueInput
    create: XOR<profilesCreateWithoutCashTransactionsInput, profilesUncheckedCreateWithoutCashTransactionsInput>
  }

  export type ordersUpsertWithoutCashTransactionsInput = {
    update: XOR<ordersUpdateWithoutCashTransactionsInput, ordersUncheckedUpdateWithoutCashTransactionsInput>
    create: XOR<ordersCreateWithoutCashTransactionsInput, ordersUncheckedCreateWithoutCashTransactionsInput>
    where?: ordersWhereInput
  }

  export type ordersUpdateToOneWithWhereWithoutCashTransactionsInput = {
    where?: ordersWhereInput
    data: XOR<ordersUpdateWithoutCashTransactionsInput, ordersUncheckedUpdateWithoutCashTransactionsInput>
  }

  export type ordersUpdateWithoutCashTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deliveryZone?: ZoneUpdateOneWithoutDeliveryOrdersNestedInput
    pickupZone?: ZoneUpdateOneWithoutPickupOrdersNestedInput
    profiles?: profilesUpdateOneRequiredWithoutOrdersNestedInput
    orderstatus?: orderstatusUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateWithoutCashTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    orderstatus?: orderstatusUncheckedUpdateManyWithoutOrdersNestedInput
  }

  export type profilesUpsertWithoutCashTransactionsInput = {
    update: XOR<profilesUpdateWithoutCashTransactionsInput, profilesUncheckedUpdateWithoutCashTransactionsInput>
    create: XOR<profilesCreateWithoutCashTransactionsInput, profilesUncheckedCreateWithoutCashTransactionsInput>
    where?: profilesWhereInput
  }

  export type profilesUpdateToOneWithWhereWithoutCashTransactionsInput = {
    where?: profilesWhereInput
    data: XOR<profilesUpdateWithoutCashTransactionsInput, profilesUncheckedUpdateWithoutCashTransactionsInput>
  }

  export type profilesUpdateWithoutCashTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    orders?: ordersUpdateManyWithoutProfilesNestedInput
  }

  export type profilesUncheckedUpdateWithoutCashTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    full_name?: NullableStringFieldUpdateOperationsInput | string | null
    avatar_url?: NullableStringFieldUpdateOperationsInput | string | null
    role?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    orders?: ordersUncheckedUpdateManyWithoutProfilesNestedInput
  }

  export type orderstatusCreateManyOrdersInput = {
    id?: string
    status: string
    created_at?: Date | string | null
    updated_at?: Date | string | null
    description?: string | null
  }

  export type CashTransactionCreateManyOrdersInput = {
    id?: string
    driverId: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
  }

  export type orderstatusUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type orderstatusUncheckedUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type orderstatusUncheckedUpdateManyWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CashTransactionUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    driver?: profilesUpdateOneRequiredWithoutCashTransactionsNestedInput
  }

  export type CashTransactionUncheckedUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CashTransactionUncheckedUpdateManyWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ordersCreateManyProfilesInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
  }

  export type CashTransactionCreateManyDriverInput = {
    id?: string
    orderId: string
    amount: Decimal | DecimalJsLike | number | string
    status: $Enums.CashTransactionStatus
    paymentTime?: Date | string | null
    transferTime?: Date | string | null
    created_at?: Date | string | null
    updated_at?: Date | string | null
  }

  export type ordersUpdateWithoutProfilesInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deliveryZone?: ZoneUpdateOneWithoutDeliveryOrdersNestedInput
    pickupZone?: ZoneUpdateOneWithoutPickupOrdersNestedInput
    orderstatus?: orderstatusUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateWithoutProfilesInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    orderstatus?: orderstatusUncheckedUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUncheckedUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateManyWithoutProfilesInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type CashTransactionUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    orders?: ordersUpdateOneRequiredWithoutCashTransactionsNestedInput
  }

  export type CashTransactionUncheckedUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CashTransactionUncheckedUpdateManyWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: EnumCashTransactionStatusFieldUpdateOperationsInput | $Enums.CashTransactionStatus
    paymentTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transferTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PincodeCreateManyZoneInput = {
    id?: number
    code: string
  }

  export type ordersCreateManyDeliveryZoneInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    pickupZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
  }

  export type ordersCreateManyPickupZoneInput = {
    id: string
    created_at?: Date | string | null
    pickup_location: string
    delivery_location: string
    sender_name: string
    sender_phone: string
    sender_email?: string | null
    sender_address: string
    receiver_name: string
    receiver_phone: string
    receiver_email?: string | null
    package_type: string
    package_weight_category: string
    package_weight: Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit: string
    package_contains?: string | null
    package_value: Decimal | DecimalJsLike | number | string
    schedule_pickup_date: Date | string
    schedule_pickup_option: string
    delivery_option: string
    payment_method: string
    transaction_id: string
    status: string
    receiver_address: string
    user_id: string
    deliveryPartner?: string | null
    deliveryPartnerID?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: string | null
    delivery_pincode?: string | null
    deliveryZoneId?: number | null
    pickupPartner?: string | null
    cash_collected?: boolean | null
    pickupPartnerID?: string | null
    cover_options?: string | null
    need_cover?: boolean | null
    isSecured?: boolean | null
  }

  export type PincodeUpdateWithoutZoneInput = {
    code?: StringFieldUpdateOperationsInput | string
  }

  export type PincodeUncheckedUpdateWithoutZoneInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
  }

  export type PincodeUncheckedUpdateManyWithoutZoneInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
  }

  export type ordersUpdateWithoutDeliveryZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupZone?: ZoneUpdateOneWithoutPickupOrdersNestedInput
    profiles?: profilesUpdateOneRequiredWithoutOrdersNestedInput
    orderstatus?: orderstatusUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateWithoutDeliveryZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    orderstatus?: orderstatusUncheckedUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUncheckedUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateManyWithoutDeliveryZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type ordersUpdateWithoutPickupZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deliveryZone?: ZoneUpdateOneWithoutDeliveryOrdersNestedInput
    profiles?: profilesUpdateOneRequiredWithoutOrdersNestedInput
    orderstatus?: orderstatusUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateWithoutPickupZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
    orderstatus?: orderstatusUncheckedUpdateManyWithoutOrdersNestedInput
    cashTransactions?: CashTransactionUncheckedUpdateManyWithoutOrdersNestedInput
  }

  export type ordersUncheckedUpdateManyWithoutPickupZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pickup_location?: StringFieldUpdateOperationsInput | string
    delivery_location?: StringFieldUpdateOperationsInput | string
    sender_name?: StringFieldUpdateOperationsInput | string
    sender_phone?: StringFieldUpdateOperationsInput | string
    sender_email?: NullableStringFieldUpdateOperationsInput | string | null
    sender_address?: StringFieldUpdateOperationsInput | string
    receiver_name?: StringFieldUpdateOperationsInput | string
    receiver_phone?: StringFieldUpdateOperationsInput | string
    receiver_email?: NullableStringFieldUpdateOperationsInput | string | null
    package_type?: StringFieldUpdateOperationsInput | string
    package_weight_category?: StringFieldUpdateOperationsInput | string
    package_weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    package_dimension_lwh?: NullableJsonNullValueInput | InputJsonValue
    package_dimension_ft?: NullableJsonNullValueInput | InputJsonValue
    package_measure_unit?: StringFieldUpdateOperationsInput | string
    package_contains?: NullableStringFieldUpdateOperationsInput | string | null
    package_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    schedule_pickup_date?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule_pickup_option?: StringFieldUpdateOperationsInput | string
    delivery_option?: StringFieldUpdateOperationsInput | string
    payment_method?: StringFieldUpdateOperationsInput | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    receiver_address?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    deliveryPartner?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    cash_payment_type?: NullableStringFieldUpdateOperationsInput | string | null
    otp?: NullableJsonNullValueInput | InputJsonValue
    pickup_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    delivery_pincode?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryZoneId?: NullableIntFieldUpdateOperationsInput | number | null
    pickupPartner?: NullableStringFieldUpdateOperationsInput | string | null
    cash_collected?: NullableBoolFieldUpdateOperationsInput | boolean | null
    pickupPartnerID?: NullableStringFieldUpdateOperationsInput | string | null
    cover_options?: NullableStringFieldUpdateOperationsInput | string | null
    need_cover?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isSecured?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}