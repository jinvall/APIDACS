import { helperB } from './moduleB';
export function helperA(n: number): number {
  return n > 0 ? helperB(n - 1) : 0;
}
