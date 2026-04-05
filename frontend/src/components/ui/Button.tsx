import React from 'react';
import { cn } from '../../lib/utils';

export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'glass' }
>(({ className, variant = 'primary', ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "px-4 py-2 rounded-xl font-bold transition-all duration-200 active:scale-95",
        {
          'bg-bamboo-green text-white shadow-md hover:bg-green-500': variant === 'primary',
          'bg-white text-gray-800 shadow-sm border border-gray-200 hover:bg-gray-50': variant === 'secondary',
          'bg-white/25 backdrop-blur-md border border-white/30 text-white shadow-glass': variant === 'glass',
        },
        className
      )}
      {...props}
    />
  );
});
Button.displayName = "Button";
