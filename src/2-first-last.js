export const firstLast = (items) => {
  if (items.length === 0) {
    return "No items!"
  }

  if (items.length === 1) {
    return `Only item: ${items[0]}`
  }

  const first = items[0]
  const last = items[items.length - 1]

  return `First: ${first}, Last: ${last}`
}
