type Props = {
  children: React.ReactNode;
};

export function Layout({ children }: Props) {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-2xl px-4 py-12">
        {children}
      </main>
    </div>
  );
}
