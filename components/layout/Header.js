import { cn } from '../../lib/utils';
import { Button } from '../ui';
import { 
  Plus, 
  RefreshCw, 
  Search,
  MoreHorizontal,
  Download,
  Upload
} from 'lucide-react';

export function Header({ 
  title, 
  subtitle, 
  onRefresh, 
  onCreate, 
  loading,
  showActions = true 
}) {
  return (
    <header className="h-16 px-6 border-b border-white/5 flex items-center justify-between bg-dark/50 backdrop-blur-sm shrink-0">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-lg font-semibold text-white">{title}</h1>
          {subtitle && (
            <p className="text-xs text-white/40 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {showActions && (
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
          
          <Button onClick={onCreate}>
            <Plus className="h-4 w-4" />
            Add New
          </Button>
        </div>
      )}
    </header>
  );
}

export function SubHeader({ children, className }) {
  return (
    <div className={cn(
      "px-6 py-3 border-b border-white/5 flex items-center gap-4 bg-dark/30",
      className
    )}>
      {children}
    </div>
  );
}
