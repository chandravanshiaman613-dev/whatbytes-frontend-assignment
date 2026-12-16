import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "Whatbytes Store",
  description: "Product catalog and shopping cart",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#f5f7fa] text-slate-900 min-h-screen flex flex-col">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}