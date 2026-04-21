import React from 'react';
import { Header } from './Header';

export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="flex-1 py-8">
        {children}
      </main>
      <footer className="bg-gray-200 dark:bg-gray-800 text-center py-4 text-sm text-gray-600 dark:text-gray-400">
        <p>&copy; 2024 Order Processing System. All rights reserved.</p>
      </footer>
    </div>
  );
};
