export function isPhone(value: string) {
  return /^1[3-9]\d{9}$/.test(value)
}

export function isValidPassword(value: string) {
  return value.length >= 6
}
