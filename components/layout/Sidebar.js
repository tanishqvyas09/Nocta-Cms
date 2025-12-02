import { cn } from '../../lib/utils';
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Database,
  ChevronRight,
  Sparkles
} from 'lucide-react';

const navItems = [
  { id: 'pages', label: 'Pages', icon: FileText },
  { id: 'database', label: 'Database', icon: Database },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function MainSidebar({ activeNav, onNavChange }) {
  return (
    <aside className="w-[72px] h-screen bg-dark border-r border-white/5 flex flex-col items-center py-4 shrink-0">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center shadow-glow">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col items-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavChange(item.id)}
              className={cn(
                'w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group relative',
                isActive 
                  ? 'bg-white/10 text-primary' 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
            >
              <Icon className="w-5 h-5" />
              
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-dark-50 border border-white/10 rounded-lg text-xs font-medium text-white opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                {item.label}
              </div>
              
              {/* Active indicator */}
              {isActive && (
                <div className="absolute left-0 w-0.5 h-6 bg-primary rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export function PagesSidebar({ pages, activePage, onPageChange, isCollapsed }) {
  if (isCollapsed) return null;

  // Group pages by category (main tables vs translation tables)
  const groupedPages = pages.reduce((acc, page) => {
    const isTranslation = page.includes('_translations');
    const key = isTranslation ? 'translations' : 'main';
    if (!acc[key]) acc[key] = [];
    acc[key].push(page);
    return acc;
  }, {});

  return (
    <aside className="w-64 h-screen bg-dark-50/50 border-r border-white/5 flex flex-col shrink-0 animate-slide-in">
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <h2 className="text-sm font-semibold text-white">Pages</h2>
        <p className="text-xs text-white/40 mt-1">{pages.length} tables available</p>
      </div>

      {/* Search */}
      <div className="px-3 py-2">
        <input
          type="text"
          placeholder="Search pages..."
          className="w-full h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50"
        />
      </div>

      {/* Pages list */}
      <div className="flex-1 overflow-y-auto py-2">
        {Object.entries(groupedPages).map(([group, items]) => (
          <div key={group} className="mb-4">
            <div className="px-4 py-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-white/30">
                {group === 'main' ? 'Content Tables' : 'Translations'}
              </span>
            </div>
            {items.map((page) => {
              const isActive = activePage === page;
              const displayName = page
                .replace(/_/g, ' ')
                .replace(/(^\w|\s\w)/g, m => m.toUpperCase())
                .replace(' Translations', '');
              
              return (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={cn(
                    'w-full px-4 py-2.5 flex items-center gap-3 text-left transition-all duration-150',
                    isActive 
                      ? 'bg-primary/10 text-primary border-l-2 border-primary' 
                      : 'text-white/60 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                  )}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span className="text-sm truncate">{displayName}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto shrink-0" />}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
}

export function SectionsSidebar({ sections, activeSection, onSectionChange }) {
  if (!sections || sections.length === 0) return null;

  return (
    <aside className="w-56 h-screen bg-surface/30 border-r border-white/5 flex flex-col shrink-0 animate-slide-in">
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <h2 className="text-sm font-semibold text-white">Sections</h2>
        <p className="text-xs text-white/40 mt-1">{sections.length} fields</p>
      </div>

      {/* Sections list */}
      <div className="flex-1 overflow-y-auto py-2">
        {sections.map((section, index) => {
          const isActive = activeSection === section.column;
          
          return (
            <button
              key={section.column}
              onClick={() => onSectionChange(section.column)}
              className={cn(
                'w-full px-4 py-2.5 flex items-center gap-3 text-left transition-all duration-150',
                isActive 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              )}
            >
              <span className="w-5 h-5 rounded bg-white/10 flex items-center justify-center text-xs font-medium">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-sm truncate block">{section.column}</span>
                <span className="text-[10px] text-white/30 uppercase">{section.type}</span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
