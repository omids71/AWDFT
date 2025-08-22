import { Button } from '@/components/ui/button.jsx'
import { Menu, X, BookOpen, User, LogIn } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">AWDFT</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">خانه</a>
            <a href="#courses" className="text-gray-700 hover:text-blue-600 transition-colors">دوره‌ها</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">درباره ما</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">تماس</a>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-700">
              <User className="h-4 w-4 mr-2" />
              ورود
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <LogIn className="h-4 w-4 mr-2" />
              ثبت‌نام
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">خانه</a>
              <a href="#courses" className="text-gray-700 hover:text-blue-600 transition-colors">دوره‌ها</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">درباره ما</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">تماس</a>
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Button variant="ghost" className="justify-start">
                  <User className="h-4 w-4 mr-2" />
                  ورود
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 justify-start">
                  <LogIn className="h-4 w-4 mr-2" />
                  ثبت‌نام
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

