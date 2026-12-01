import * as loginData from '../testdata/loginData.json'
import * as testData from '../testdata/testdata.json'
import checkoutData from '../testdata/checkoutData.json'


// 1. Register all your JSON files in one central map
const testDataFiles = {
  login: loginData,
  testData: testData,
  checkout: checkoutData
} as const;

// Helper types to extract file names and their specific keys
type TestDataMap = typeof testDataFiles;
export type FileName = keyof TestDataMap;

// 2. Recursive Type: Generates dot-notation paths (e.g., "admin.userName" | "customer.profile.email")
type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? ObjectType[Key] extends Array<any>
      ? `${Key}` // Stops recursion at arrays so array methods don't pollute autocomplete
      : `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

// 3. Helper Type: Resolves the exact return type of a dot-notation path
type PathValue<T, P extends string> = P extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? PathValue<T[Key], Rest>
    : never
  : P extends keyof T
  ? T[P]
  : never;

export class JsonTestDataReader {
  /**
   * Fetches top-level or deeply nested values using dot-notation with full IDE autocomplete.
   */
  public static getData<
    F extends FileName,
    P extends NestedKeyOf<TestDataMap[F]>
  >(fileName: F, keyPath: P): PathValue<TestDataMap[F], P> {
    const keys = (keyPath as string).split('.');
    let current: any = testDataFiles[fileName];

    for (const key of keys) {
      current = current?.[key];
    }

    return current;
  }
}
