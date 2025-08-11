import '../styles/globals.css';

import Navbar from './components/Navbar';
import { TodosProvider } from './context/TodoContext';


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 min-h-screen text-white">
        <Navbar />
        <TodosProvider>
          <main className="max-w-3xl mx-auto p-6">{children}</main>
        </TodosProvider>
      </body>
    </html>
  );
}
