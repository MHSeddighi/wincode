export function transformObject(input) {
  const output = {}

  for (const key in input) {
    if (input.hasOwnProperty(key)) {
      if (Array.isArray(input[key])) {
        if (input[key].length === 1) {
          output[`${key}__contains`] = input[key][0]
        } else {
          output[`${key}__in`] = input[key].join(',')
        }
      } else {
        output[key] = input[key]
      }
    }
  }

  return output
}
