export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface CursorPage<T> {
  items: T[];
  pagination: {
    hasMore: boolean;
    nextCursor: string | null;
  };
}
