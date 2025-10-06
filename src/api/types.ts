export interface ImageData {
  url: string;
  width: number;
  height: number;
}

export type PaginationParams = {
  offset?: number;
  limit?: number;
};
