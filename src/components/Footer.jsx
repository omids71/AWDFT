import { BookOpen, Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">AWDFT</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              پلتفرم تخصصی آموزش هوش مصنوعی و توسعه وب با رویکرد پروژه‌محور و کاربردی
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">دسترسی سریع</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">خانه</a></li>
              <li><a href="#courses" className="text-gray-400 hover:text-white transition-colors">دوره‌ها</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">درباره ما</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">تماس با ما</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">وبلاگ</a></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-4">دوره‌ها</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">یادگیری ماشین</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">توسعه وب فول‌استک</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">پردازش زبان طبیعی</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">مشاوره رایگان</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">تماس با ما</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-400">
                <Mail className="h-4 w-4 mr-3" />
                info@awdft.ir
              </li>
              <li className="flex items-center text-gray-400">
                <Phone className="h-4 w-4 mr-3" />
                021-12345678
              </li>
              <li className="flex items-center text-gray-400">
                <MapPin className="h-4 w-4 mr-3" />
                تهران، ایران
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 AWDFT. تمامی حقوق محفوظ است.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">حریم خصوصی</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">شرایط استفاده</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">سوالات متداول</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

