export function id(value: string) {
  if (
    !/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(value) ||
    value === "00000000-0000-0000-0000-000000000000"
  )
    throw new TypeError("Invalid homework identifier");
  return value;
}
export function proof(revision: string) {
  if (!/^[\da-f]{64}$/.test(revision))
    throw new TypeError("Invalid homework revision");
  return '"' + revision + '"';
}
