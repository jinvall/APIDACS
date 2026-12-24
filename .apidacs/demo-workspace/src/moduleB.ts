import { helperA } from './moduleA';
export function helperB(n: number): number {
  return n > 0 ? helperA(n - 1) : 1;
}
