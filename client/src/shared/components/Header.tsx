import { Sun, Moon } from "lucide-react";

type Props = {
  dark: boolean;
  onToggle: () => void;
};

export function Header({ dark, onToggle }: Props) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-2xl px-4 h-14 flex items-center justify-between">
        <span className="text-lg font-semibold tracking-tight text-foreground">
          Racambio Pilot
        </span>
        <button
          onClick={onToggle}
          className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="Toggle theme"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
