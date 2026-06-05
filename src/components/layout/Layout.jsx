import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "../ui/BackToTop";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
