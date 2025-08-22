import { Button } from '@/components/ui/button.jsx'
import { ArrowRight, Play, Star, Users, BookOpen, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-right">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              آینده‌ای در 
              <span className="text-blue-600"> هوش مصنوعی</span> و 
              <span className="text-indigo-600"> توسعه وب</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              با دوره‌های پروژه‌محور و کاربردی AWDFT، مهارت‌های مورد نیاز بازار کار را در کمترین زمان فرا بگیرید و آینده شغلی خود را تضمین کنید.
            </p>
            
            {/* Stats */}
            <div className="flex justify-center lg:justify-end space-x-8 mb-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-5 w-5 text-blue-600 mr-1" />
                  <span className="text-2xl font-bold text-gray-900">500+</span>
                </div>
                <p className="text-sm text-gray-600">دانشجوی موفق</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <BookOpen className="h-5 w-5 text-indigo-600 mr-1" />
                  <span className="text-2xl font-bold text-gray-900">3</span>
                </div>
                <p className="text-sm text-gray-600">دوره تخصصی</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-5 w-5 text-green-600 mr-1" />
                  <span className="text-2xl font-bold text-gray-900">95%</span>
                </div>
                <p className="text-sm text-gray-600">رضایت دانشجویان</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
                شروع یادگیری
                <ArrowRight className="mr-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                <Play className="ml-2 h-5 w-5" />
                مشاهده نمونه
              </Button>
            </div>

            {/* Rating */}
            <div className="flex items-center justify-center lg:justify-end mt-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="mr-2 text-gray-600">4.9 از 5 (بر اساس 200+ نظر)</span>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="space-y-4">
                <div className="h-4 bg-blue-200 rounded w-3/4"></div>
                <div className="h-4 bg-indigo-200 rounded w-1/2"></div>
                <div className="h-4 bg-green-200 rounded w-5/6"></div>
                <div className="h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                    <p className="text-gray-700 font-medium">دوره‌های تعاملی</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="h-4 bg-yellow-200 rounded flex-1"></div>
                  <div className="h-4 bg-red-200 rounded flex-1"></div>
                  <div className="h-4 bg-purple-200 rounded flex-1"></div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg animate-bounce">
              <Award className="h-6 w-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-indigo-600 text-white p-3 rounded-full shadow-lg animate-pulse">
              <Star className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

