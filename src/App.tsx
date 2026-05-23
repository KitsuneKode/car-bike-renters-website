import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "sonner";

const LandingPage = lazy(() => import("./app/page"));
const AdminCRM = lazy(() => import("./app/admin/page"));
const MockupStudio = lazy(() => import("./app/mockups/page"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function NotFound() {
  const location = useLocation();

  return (
    <main className="min-h-screen bg-[#090b0f] text-stone-100 flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-orange-300">Route unavailable</p>
        <h1 className="mt-4 text-3xl font-black tracking-tight">Nothing parked here.</h1>
        <p className="mt-3 text-sm leading-6 text-stone-400">
          The route <span className="font-mono text-stone-200">{location.pathname}</span> is not part of
          this rental workspace.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-orange-500 px-4 py-2 text-sm font-black text-black transition hover:bg-orange-400"
        >
          Back to rentals
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#090b0f] px-6 py-8 text-sm font-bold text-stone-300">
              Loading workspace.
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/admin" element={<AdminCRM />} />
            <Route path="/mockups" element={<MockupStudio />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toaster richColors position="bottom-right" />
    </QueryClientProvider>
  );
}
