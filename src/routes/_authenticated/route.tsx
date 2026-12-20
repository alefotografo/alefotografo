import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

function AuthenticatedLayout() {
  // QueryClient criado por sessão de área restrita — react-query só entra no
  // bundle das rotas /admin (chunk vendor-tanstack-query), nunca nas páginas
  // públicas.
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    // Import dinâmico: o cliente de autenticação (~200 KB) só é baixado quando
    // alguém entra na área restrita, e não em toda página pública.
    const { supabase } = await import("@/integrations/supabase/client");
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth/" });
    return { user: data.user };
  },
  component: AuthenticatedLayout,
});
