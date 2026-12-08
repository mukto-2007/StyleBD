import "./globals.css";
import { Suspense } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { ProductsProvider } from "@/context/ProductsContext";
import { CartProvider } from "@/context/CartContext";
import { getCatalog } from "@/lib/catalog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// SEO: পেজের শিরোনাম ও বিবরণ
export const metadata = {
  title: "StyleBD | আধুনিক ফ্যাশন",
  description: "ছেলে ও মেয়েদের আধুনিক পোশাক ও অ্যাকসেসরিজ, সারা বাংলাদেশে ডেলিভারি।",
};

// ডাটাবেস থেকে পণ্য এনে সব পেজে দেওয়া। ডাটাবেস না পেলেও সাইট যেন চালু থাকে।
async function Catalog({ children }) {
  let data = { products: [], categories: [] };
  try {
    data = await getCatalog();
  } catch (e) {
    console.error("পণ্য আনা যায়নি:", e);
  }
  return (
    <ProductsProvider products={data.products} categories={data.categories}>
      {children}
    </ProductsProvider>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body>
        <LanguageProvider>
          <Suspense fallback={null}>
            <Catalog>
              <AuthProvider>
                <CartProvider>
                  <Navbar />
                  <main>{children}</main>
                  <Footer />
                </CartProvider>
              </AuthProvider>
            </Catalog>
          </Suspense>
        </LanguageProvider>
      </body>
    </html>
  );
}
