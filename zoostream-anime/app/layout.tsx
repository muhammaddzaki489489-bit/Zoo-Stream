import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'ZooStream - Anime Streaming Platform',
  description: 'Platform streaming anime terbaik dengan subtitle Indonesia, koleksi lengkap, dan kualitas HD',
  icons: {
    icon: '🎌',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-neutral-950/50 border-t border-neutral-800 mt-16 py-8">
          <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
            <p>© 2024 ZooStream | Platform Streaming Anime Terbaik</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
