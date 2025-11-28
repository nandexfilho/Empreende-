import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';

const Layout: React.FC = () => {
  const location = useLocation();

  const getPageTitle = (pathname: string) => {
    switch (pathname) {
      case '/dashboard': return 'Dashboard';
      case '/projects': return 'Meus Projetos';
      case '/community': return 'Comunidade';
      case '/resources': return 'Recursos';
      case '/mentorship': return 'Mentorias';
      case '/profile': return 'Configurações';
      default: return 'Empreende+';
    }
  };

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200">
      {/* SideNavBar */}
      <aside className="flex w-64 flex-col bg-white dark:bg-gray-900/50 border-r border-gray-200 dark:border-gray-800 p-4 shrink-0 hidden md:flex">
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="bg-primary/20 text-primary rounded-full p-2 flex items-center justify-center size-10">
            <span className="material-symbols-outlined">insights</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-gray-900 dark:text-white text-base font-medium leading-normal">Empreende+</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Workspace do Usuário</p>
          </div>
        </div>
        
        <nav className="flex flex-col gap-2 flex-grow">
          <NavItem to="/dashboard" icon="dashboard" label="Dashboard" />
          <NavItem to="/projects" icon="folder" label="Projetos" />
          <NavItem to="/community" icon="groups" label="Comunidade" />
          <NavItem to="/resources" icon="library_books" label="Recursos" />
          <NavItem to="/mentorship" icon="school" label="Mentorias" />
          <NavItem to="/profile" icon="settings" label="Configurações" />
        </nav>

        <div className="mt-auto">
          <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal hover:bg-primary/90 transition-colors">
            Upgrade para o Pro
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* TopNavBar */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 px-6 py-3 shrink-0 z-20">
          <div className="flex items-center gap-4 lg:gap-8">
            <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">{getPageTitle(location.pathname)}</h2>
            <div className="hidden md:flex flex-col min-w-40 h-10 w-64 lg:w-80">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-gray-100 dark:bg-gray-800">
                <div className="text-gray-500 dark:text-gray-400 flex items-center justify-center pl-3">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input 
                  className="w-full bg-transparent border-none text-sm text-gray-900 dark:text-white placeholder:text-gray-500 focus:ring-0" 
                  placeholder="Buscar..." 
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold gap-2 hover:bg-primary/90 transition-colors">
              <span className="material-symbols-outlined text-[20px]">add</span>
              <span>Novo</span>
            </button>
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-gray-100 dark:ring-gray-800" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCARYxBcyEVhd3s-9kHYag0a46rlysobk_1jbeCAw_DjrqZj5lqUE51vIjhn3ANtv0IQALIpFSrkYH2lHGQE9YgJ00XG23JYA35-lSrzOIE11bgl7smCbt58IRckvbnW9R8VpfOEPU_Suvp9xebnLQbC26EVPTOS5NDDkwBFwgh4XXwJQ30o8THAn5b0LYdvuvxw6yrCWXuHDMDAfYsHAuJZjgiVxUTm6ZKd8TwOr67vl8xal7F8F910il2L4j1lkC3HPNfeIMVvBt5")'}}></div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-auto bg-background-light dark:bg-background-dark">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

interface NavItemProps {
  to: string;
  icon: string;
  label: string;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label }) => {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => 
        `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
          isActive 
            ? 'bg-primary/10 text-primary font-medium' 
            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
        }`
      }
    >
      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
      <p className="text-sm leading-normal">{label}</p>
    </NavLink>
  );
};

export default Layout;