import { HelpCircle, Bell, User } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-21 items-center justify-between  border-b border-[#E3E5EA] bg-card px-6">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-active">
          <span className="text-xs font-bold text-primary-foreground">P</span>
        </div>
        <span className="text-base font-semibold text-foreground">Padjadjaran</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
          <HelpCircle className="h-5 w-5" />
        </button>
        <button className="relative flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-destructive" />
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <User className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

export default AppHeader;