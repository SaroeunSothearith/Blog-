// filepath: src/types/custom.d.ts
// Provide minimal TypeScript declarations to satisfy project when @types/react
// or Next's types are not available.

declare module 'next/link' {
  import * as React from 'react';
  type LinkProps = any;
  const Link: React.FC<LinkProps>;
  export default Link;
}

declare module 'next/navigation' {
  // Minimal hooks used by the project
  export function useRouter(): {
    push(url: string): void;
    refresh(): void;
    [key: string]: any;
  };
  export function usePathname(): string | null;
}

// Fallback JSX namespace so JSX elements compile when React types are missing.
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  interface ElementChildrenAttribute { children: {} }
}
