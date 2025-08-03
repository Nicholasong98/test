import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  renderTime: number;
  memoryUsage?: {
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
  };
}

export function usePerformance(componentName: string) {
  const renderStartTime = useRef<number>(0);
  const renderCount = useRef<number>(0);

  useEffect(() => {
    renderStartTime.current = performance.now();
    renderCount.current += 1;

    return () => {
      const renderTime = performance.now() - renderStartTime.current;
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Performance] ${componentName} render #${renderCount.current}:`, {
          renderTime: `${renderTime.toFixed(2)}ms`,
          memoryUsage: (performance as any).memory ? {
            usedJSHeapSize: `${((performance as any).memory.usedJSHeapSize / 1024 / 1024).toFixed(2)}MB`,
            totalJSHeapSize: `${((performance as any).memory.totalJSHeapSize / 1024 / 1024).toFixed(2)}MB`,
            jsHeapSizeLimit: `${((performance as any).memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2)}MB`,
          } : undefined,
        });
      }
    };
  });

  // Return performance metrics for external monitoring
  const getMetrics = (): PerformanceMetrics => {
    const renderTime = performance.now() - renderStartTime.current;
    const memoryUsage = (performance as any).memory ? {
      usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
      totalJSHeapSize: (performance as any).memory.totalJSHeapSize,
      jsHeapSizeLimit: (performance as any).memory.jsHeapSizeLimit,
    } : undefined;

    return { renderTime, memoryUsage };
  };

  return { getMetrics, renderCount: renderCount.current };
} 