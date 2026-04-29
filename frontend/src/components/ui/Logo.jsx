import { Rocket } from 'lucide-react';

export const Logo = ({ className = '', size = 'md', hideText = false }) => {
  const sizes = {
    sm: { icon: 16, container: 'w-8 h-8', text: 'text-lg' },
    md: { icon: 20, container: 'w-10 h-10', text: 'text-xl' },
    lg: { icon: 32, container: 'w-16 h-16', text: 'text-3xl' },
    xl: { icon: 48, container: 'w-24 h-24', text: 'text-5xl' },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${s.container} bg-primary rounded-xl flex items-center justify-center text-on-primary shadow-lg shadow-primary/20 shrink-0`}>
        <Rocket size={s.icon} strokeWidth={2.5} />
      </div>
      {!hideText && (
        <div className="flex flex-col leading-tight">
          <span className={`${s.text} font-black tracking-tighter text-on-surface font-headline uppercase`}>
            Voyager
          </span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-on-surface-variant uppercase opacity-60">
            Precision Travel
          </span>
        </div>
      )}
    </div>
  );
};
