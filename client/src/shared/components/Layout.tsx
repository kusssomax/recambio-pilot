import { useState, useEffect } from "react";
import { Header } from "./Header";

type Props = {
  children: React.ReactNode;
};

export function Layout({ children }: Props) {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-background">
      <Header dark={dark} onToggle={() => setDark((d) => !d)} />
      <main className="mx-auto max-w-3xl px-4 py-12">
        {children}
      </main>
    </div>
  );
}
