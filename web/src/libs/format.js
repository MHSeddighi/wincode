import { digitsEnToFa } from '@persian-tools/persian-tools'

export function enToFa(input) {
  if (!input) {
    return input;
  }

  return digitsEnToFa(input)
}
