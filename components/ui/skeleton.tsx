import * as React from 'react';
import { cn } from '../../lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  rounded?: string;
}

export function Skeleton({ width = '100%', height = 12, rounded = '0.5rem', className, ...props }: SkeletonProps) {
  const style: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    borderRadius: rounded,
  };

  return <div className={cn('skeleton', className)} style={style} role="status" aria-hidden {...props} />;
}

export default Skeleton;
