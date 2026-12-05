
import { Suspense } from "react";

export default function DepartmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<p className="p-8">Loading department...</p>}>
      {children}
    </Suspense>
  );
}