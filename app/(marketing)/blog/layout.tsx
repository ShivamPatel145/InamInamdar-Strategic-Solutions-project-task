export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Header & Footer are provided by the parent (marketing)/layout.tsx
  return <>{children}</>;
}
