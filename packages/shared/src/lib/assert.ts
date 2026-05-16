/** 非空断言，便于在边界处集中校验 */
export function assertDefined<T>(
  value: T | null | undefined,
  message = "expected defined value",
): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(message);
  }
}
