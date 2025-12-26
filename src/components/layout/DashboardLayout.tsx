import { Suspense, memo } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { LoadingSpinner } from "../ui/loading-spinner";

const DashboardLayoutComponent = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

const PageLoader = memo(() => (
  <div className="flex h-full items-center justify-center">
    <LoadingSpinner size="lg" />
  </div>
));

PageLoader.displayName = "PageLoader";

export const DashboardLayout = memo(DashboardLayoutComponent);
DashboardLayout.displayName = "DashboardLayout";
