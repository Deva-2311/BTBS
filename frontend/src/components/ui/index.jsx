import { motion } from 'framer-motion';
import { Logo } from './Logo';

export { Logo };

// ── Core Primitives ─────────────────────────────────────────────────────────

export const Card = ({ children, className = '', hover = true, pd = 'p-6', style = {} }) => (
  <motion.div
    whileHover={hover ? { translateY: -4 } : {}}
    className={`bg-surface-container-lowest rounded-[28px] shadow-sm hover:shadow-diffusion transition-all duration-500 ${pd} ${className}`}
    style={style}
  >
    {children}
  </motion.div>
);

export const Button = ({ children, variant = 'primary', className = '', loading = false, ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-lg shadow-primary/20',
    secondary: 'bg-surface-container-high text-on-surface hover:bg-surface-variant',
    outline: 'border border-outline-variant text-on-surface hover:bg-surface-container-low focus:ring-1 focus:ring-primary/20',
    ghost: 'text-on-surface-variant hover:text-primary hover:bg-primary/5',
    dark: 'bg-on-background text-white hover:opacity-90'
  };
  
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      disabled={loading}
      className={`rounded-2xl px-8 py-3.5 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all disabled:opacity-50 ${variants[variant] || ''} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Processing
        </span>
      ) : children}
    </motion.button>
  );
};

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const styles = {
    primary:  'bg-primary/10 text-primary border-primary/20',
    secondary:'bg-secondary/10 text-secondary border-secondary/20',
    success:  'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
    accent:   'bg-amber-100 text-amber-900 border-amber-200',
    error:    'bg-error-container/40 text-on-error-container border-error/10',
    warning:  'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
    outline:  'border border-outline-variant text-on-surface-variant'
  };
  
  return (
    <span className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest border inline-flex items-center ${styles[variant] || styles.primary} ${className}`}>
      {children}
    </span>
  );
};

export const Input = ({ label, icon: Icon, className = '', error, ...props }) => (
  <div className="mb-5 w-full">
    {label && <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">{label}</label>}
    <div className={`relative flex items-center bg-surface-container-high/60 rounded-2xl px-5 py-4 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/10 transition-all duration-300 ${error ? 'ring-2 ring-error/20' : ''}`}>
      {Icon && <Icon size={18} className="text-primary mr-4 shrink-0 opacity-80" />}
      <input 
        className={`bg-transparent border-none focus:ring-0 w-full p-0 text-on-surface font-semibold placeholder:text-outline/60 text-sm ${className}`} 
        {...props} 
      />
    </div>
    {error && <p className="text-[10px] text-error font-bold mt-1.5 px-4 uppercase tracking-tighter">{error}</p>}
  </div>
);

// ── Voyager Elite Primitives ────────────────────────────────────────────────

export const JourneyTimeline = ({ source, destination, depTime, arrTime, date, className = '' }) => (
  <div className={`flex items-center justify-between gap-6 ${className}`}>
    <div className="text-left">
      <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40 mb-1">Departure</div>
      <div className="text-xl font-black text-on-surface leading-tight">{source}</div>
      {depTime && <div className="text-sm font-bold text-primary mt-1">{depTime}</div>}
    </div>
    
    <div className="flex-grow flex flex-col items-center gap-2 px-4 relative pt-4">
        <div className="w-full h-[2px] bg-outline-variant/30 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-primary bg-white z-10" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-outline bg-white z-10" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-primary bg-surface p-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h1" />
                    <circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" />
                </svg>
            </div>
        </div>
        {date && <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-2">{date}</div>}
    </div>

    <div className="text-right">
      <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40 mb-1">Arrival</div>
      <div className="text-xl font-black text-on-surface leading-tight">{destination}</div>
      {arrTime && <div className="text-sm font-bold text-primary mt-1">{arrTime}</div>}
    </div>
  </div>
);

export const PriceSummary = ({ items, total, savings, className = '' }) => (
  <Card className={`p-8 !rounded-[32px] ${className}`} hover={false}>
    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8 opacity-60">Price Summary</h3>
    <div className="space-y-5 mb-8">
      {items.map((item, i) => (
        <div key={i} className="flex justify-between items-center">
          <span className="text-sm font-bold text-on-surface-variant">{item.label}</span>
          <span className="text-sm font-black text-on-surface">₹{item.amount}</span>
        </div>
      ))}
    </div>
    <div className="pt-8 border-t border-outline-variant/30 flex justify-between items-end">
        <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40 mb-1">Total Amount</div>
            <div className="text-4xl font-black text-primary tracking-tighter italic">₹{total}</div>
        </div>
        {savings && (
            <Badge variant="accent" className="bg-amber-400/20 text-amber-700 border-none">Saved ₹{savings}</Badge>
        )}
    </div>
  </Card>
);

export const StatCard = ({ icon: Icon, label, value, colorClass = 'text-primary', bgClass = 'bg-primary/10', sub }) => (
  <Card pd="p-8" className="flex flex-col md:flex-row items-start md:items-center gap-7">
    <div className={`w-20 h-20 rounded-[24px] flex items-center justify-center shrink-0 ${bgClass} shadow-inner`}>
      {Icon && <Icon size={36} className={colorClass} />}
    </div>
    <div>
      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-2 opacity-50">{label}</div>
      <div className={`text-4xl font-black ${colorClass} tracking-tighter italic leading-none`}>{value}</div>
      {sub && <div className="text-xs font-bold text-emerald-600 mt-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {sub}
      </div>}
    </div>
  </Card>
);

export const DataTable = ({ columns, rows, emptyMsg = 'No records found', idPrefix = 'row' }) => (
  <div className="overflow-x-auto rounded-[24px] bg-surface-container-lowest shadow-sm border border-outline-variant/10">
    <table className="w-full text-left border-separate border-spacing-0">
      <thead className="bg-surface-container-high/30">
        <tr>
          {columns.map(col => (
            <th key={col.key} className="px-8 py-6 text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-black whitespace-nowrap">
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-outline-variant/10">
        {rows.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className="text-center py-20 text-on-surface-variant text-sm font-medium italic opacity-60">
              {emptyMsg}
            </td>
          </tr>
        ) : rows.map((row, i) => (
          <tr key={i} id={`${idPrefix}-${i}`} className="hover:bg-surface-container-low/30 transition-all duration-300 group">
            {columns.map(col => (
              <td key={col.key} className={`px-8 py-6 text-sm ${col.muted ? 'text-on-surface-variant font-medium' : 'text-on-surface font-bold'} ${col.nowrap ? 'whitespace-nowrap' : ''}`}>
                {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const SearchBar = ({ placeholder = 'Search analytics...', value, onChange, className = '' }) => (
  <div className={`relative inline-flex items-center group ${className}`}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
      className="absolute left-5 text-primary opacity-40 group-focus-within:opacity-100 transition-opacity pointer-events-none">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
    <input 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder}
      className="pl-14 pr-6 py-4 bg-surface-container-high/60 border-none rounded-2xl text-on-surface text-sm font-bold focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/10 transition-all min-w-[320px] placeholder:text-outline/50 shadow-inner"
    />
  </div>
);

export const FilterPill = ({ label, active, onClick }) => (
  <button 
    onClick={onClick} 
    className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 border-2 ${
      active 
        ? 'bg-primary border-primary text-on-primary shadow-lg shadow-primary/20' 
        : 'bg-transparent border-outline-variant/30 text-on-surface-variant hover:border-primary/40 hover:text-primary'
    }`}
  >
    {label}
  </button>
);
