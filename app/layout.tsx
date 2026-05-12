import type { Metadata } from 'next';
import Header from '@components/Header';
import Footer from '@components/Footer';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'DeliveryHub - Fast Local Delivery',
  description: 'Order groceries, food, and items from local stores with fast delivery',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
