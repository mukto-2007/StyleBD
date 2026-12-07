import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// SEO: পেজের শিরোনাম ও বিবরণ
export const metadata = {
  title: "StyleBD | আধুনিক ফ্যাশন",
  description: "ছেলে ও মেয়েদের আধুনিক পোশাক ও অ্যাকসেসরিজ, সারা বাংলাদেশে ডেলিভারি।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body>
        <LanguageProvider>
          <AuthProvider>
            <CartProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
            </CartProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
