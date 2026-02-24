import  Sidebar from '../components/sidebar';
import { Outlet } from 'react-router-dom';
import Header from '../components/header';

export function AppLayout() {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <div className="ml-20 flex flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-auto bg-background px-8 py-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
}