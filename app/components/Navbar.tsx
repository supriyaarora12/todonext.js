'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `px-4 py-2 rounded-lg ${pathname === path ? 'bg-white text-purple-600' : 'hover:bg-purple-700'}`;

  return (
    <nav className="bg-purple-800 p-4 shadow-md flex gap-4 justify-center">
      <Link href="/" className={linkClass('/')}>Home</Link>
      <Link href="/add" className={linkClass('/add')}>Add Todo</Link>
      <Link href="/completed" className={linkClass('/completed')}>Completed</Link>
    </nav>
  );
}
