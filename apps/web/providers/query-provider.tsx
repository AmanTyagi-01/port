"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/**
 * React Query is intentionally scoped to client-side, authenticated
 * interactions only (the admin panel's CRUD tables, which need
 * refetch-on-mutation and optimistic updates). Public pages use
 * Server Components with direct fetch + Next's own ISR caching
 * instead — that's simpler and means public pages don't ship a
 * client-side data-fetching library at all.
 */
export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 30_000, retry: 1 },
        },
      })
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
