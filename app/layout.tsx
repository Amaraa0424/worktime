import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { WorkersProvider } from '@/context/WorkersContext';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Worktime Scheduler',
  description: 'Manage and review worker rest days',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WorkersProvider>
          <nav className="bg-gray-100 border-b mb-6">
            <div className="max-w-4xl mx-auto flex gap-6 p-4">
              <Link href="/workers" className="hover:underline">Workers</Link>
              <Link href="/review" className="hover:underline">Review</Link>
              <Link href="/finalize" className="hover:underline">Finalize</Link>
            </div>
          </nav>
          {children}
        </WorkersProvider>
      </body>
    </html>
  );
}
