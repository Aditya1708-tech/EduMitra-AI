import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-shadow transition-transform transform-gpu shadow-sm hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-4 focus:ring-sky-300 dark:focus:ring-sky-600',
        'bg-gradient-to-br from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600',
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = 'Button';
