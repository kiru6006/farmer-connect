import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export function Card({
  children,
  className = '',
  ...rest
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-xs ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'danger' | 'success';

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-rose-900 text-white hover:bg-rose-800',
  secondary: 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100',
  subtle: 'border border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  success: 'bg-emerald-700 text-white hover:bg-emerald-800',
};

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${BUTTON_STYLES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = 'slate',
  className = '',
}: {
  children: ReactNode;
  tone?: 'slate' | 'rose' | 'emerald' | 'amber' | 'teal';
  className?: string;
}) {
  const tones = {
    slate: 'bg-slate-100 text-slate-800 border-slate-200',
    rose: 'bg-rose-50 text-rose-900 border-rose-200',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    amber: 'bg-amber-50 text-amber-900 border-amber-200',
    teal: 'bg-teal-50 text-teal-800 border-teal-200',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Chip({
  active = false,
  children,
  onClick,
  className = '',
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
        active
          ? 'bg-rose-900 text-white'
          : 'bg-white border border-slate-200 text-slate-700 hover:border-rose-300 hover:text-rose-900'
      } ${className}`}
    >
      {children}
    </button>
  );
}
