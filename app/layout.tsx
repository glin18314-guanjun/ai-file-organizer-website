import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI File Organizer - Organize Files with AI',
  description: 'AI-powered file organization and classification tool',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
