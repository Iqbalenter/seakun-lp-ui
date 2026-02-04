import type { IPagination } from "./pagination";

export interface IResponse<T = undefined> {
  data: T;
  meta?: IMeta;
}

interface IMeta {
  code: number;
  pagination: IPagination;
  message?: null | string;
}
