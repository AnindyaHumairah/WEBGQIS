import * as React from 'react';

import { cn } from '@/utils/classname';

function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      data-slot="label"
      className={cn(
        'text-sm leading-none font-medium text-slate-700 select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 dark:text-slate-200',
        className
      )}
      {...props}
    />
  );
}

export { Label };
