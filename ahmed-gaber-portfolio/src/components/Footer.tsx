import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">أحمد جابر</h3>
            <p className="text-gray-400">
              مصور وفيديوغرافر محترف متخصص في التصوير الطبيعي والفعاليات
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors">
                  أعمالي
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  عني
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  اتصل بي
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">تواصل معي</h4>
            <div className="flex gap-4">
              <Link
                href="https://instagram.com/ahmedgaber"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </Link>
              <Link
                href="https://behance.net/ahmedgaber"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Behance"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.5 11c1.93 0 3.5-1.57 3.5-3.5S9.43 4 7.5 4S4 5.57 4 7.5S5.57 11 7.5 11zm0-5c.83 0 1.5.67 1.5 1.5S8.33 9 7.5 9S6 8.33 6 7.5S6.67 6 7.5 6zM20 12v-1h-3c-.55 0-1-.45-1-1s.45-1 1-1h3V8h-3c-.55 0-1-.45-1-1s.45-1 1-1h3V5h-3c-1.66 0-3 1.34-3 3s1.34 3 3 3h3zm-8 6c0 .55.45 1 1 1h2v1h-2c-.55 0-1 .45-1 1s.45 1 1 1h2c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-2v-1h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1z"/>
                </svg>
              </Link>
              <Link
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={24} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} أحمد جابر. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
