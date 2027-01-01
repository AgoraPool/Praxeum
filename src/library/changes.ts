// Indexes, graph edges and issue panels share the same record objects. Keep
// their identities and undo only fields overwritten by a language or event.
export function changeSet() {
  const undo: (() => void)[] = []
  type Changes<T> = T extends readonly unknown[]
    ? Partial<Pick<T, Extract<keyof T, `${number}`>>>
    : Partial<T>
  function edit<T extends object>(record: T, changes: Changes<T>) {
    for (const key of Object.keys(changes) as (keyof T)[]) {
      const owned = Object.hasOwn(record, key)
      const before = record[key]
      undo.push(() => {
        if (owned) record[key] = before
        else delete record[key]
      })
    }
    Object.assign(record, changes)
  }
  function reset() {
    const changed = undo.length > 0
    while (undo.length) undo.pop()!()
    return changed
  }
  return { edit, reset }
}
