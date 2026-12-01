export function toman(value: number) {
  return `${new Intl.NumberFormat("fa-IR").format(value)} تومان`;
}

export function digits(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}
