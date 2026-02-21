import './globals.css';
import { CartProvider } from './context/CartContext';

export const metadata = {
  title: 'ELECTRONICS STORE',
  description: 'An online electronics store',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <CartProvider>
          <main className="flex-grow">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}