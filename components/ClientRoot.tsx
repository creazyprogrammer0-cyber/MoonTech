'use client';

import React, { useState, useEffect } from 'react';
import GsapController from '@/components/GsapController';

export default function ClientRoot({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (!mounted) {
    return (
      <div
        suppressHydrationWarning
        style={{ minHeight: '100vh', background: 'var(--zt-base, #f4f7fb)' }}
      />
    );
  }

  return (
    <>
      <GsapController />
      {children}
    </>
  );
}
