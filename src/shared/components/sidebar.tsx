import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldAlert,
  FileText,
  Settings,
  BarChart3,
  Users,
  CreditCard,
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: ShieldAlert, label: 'Fraud Detection', path: '/fraud-detection' },
  { icon: BarChart3, label: 'Reports', path: '/reports' },
  { icon: CreditCard, label: 'Transactions', path: '/transactions' },
  { icon: Users, label: 'Users', path: '/users' },
  { icon: FileText, label: 'Audit Trail', path: '/audit-trail' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-20 flex-col items-center bg-white py-4">
      {/* Logo */}
      <div className="mb-8 flex items-center justify-center">
        <img src='/src/assets/logo-assist.png' alt='Logo' className="h-10 w-10 object-contain" />
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col items-center gap-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`group relative flex h-11.25 w-12 items-center justify-center rounded-lg transition-colors ${
                isActive
                  ? 'bg-sidebar-active text-primary-foreground'
                  : 'text-sidebar-fg hover:bg-sidebar-hover hover:text-primary-foreground'
              }`}
              title={item.label}
            >
              <item.icon className="h-5 w-5" />
              {/* Tooltip */}
              <span className="absolute left-full ml-3 hidden whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background group-hover:block">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default AppSidebar;