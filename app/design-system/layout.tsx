import {
  DesignSystemSidebar,
  MobileDesignSystemNav,
} from "@/components/features/design-system/sidebar";

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <MobileDesignSystemNav />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <DesignSystemSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
