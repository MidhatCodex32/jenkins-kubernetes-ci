export function increment(count) {
  return count + 1;
}

export function decrement(count) {
  return Math.max(0, count - 1);
}

export function reset() {
  return 0;
}