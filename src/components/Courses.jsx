import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Clock, Users, Star, ArrowRight, Brain, Code, MessageSquare } from 'lucide-react'
import PaymentModal from './PaymentModal.jsx'

const courses = [
  {
    id: 1,
    title: "یادگیری ماشین کاربردی با پایتون",
    description: "از مبانی یادگیری ماشین تا پیاده‌سازی پروژه‌های واقعی با Scikit-learn",
    icon: Brain,
    duration: "8 هفته",
    students: 150,
    rating: 4.9,
    price: "2,500,000",
    level: "مقدماتی تا متوسط",
    projects: ["پیش‌بینی قیمت مسکن", "تشخیص اسپم ایمیل", "سیستم توصیه‌گر"],
    skills: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"]
  },
  {
    id: 2,
    title: "توسعه وب فول‌استک با React و Django",
    description: "ساخت اپلیکیشن‌های وب کامل از فرانت‌اند تا بک‌اند",
    icon: Code,
    duration: "12 هفته",
    students: 200,
    rating: 4.8,
    price: "3,200,000",
    level: "مقدماتی تا پیشرفته",
    projects: ["فروشگاه آنلاین", "شبکه اجتماعی", "سیستم مدیریت محتوا"],
    skills: ["React", "Django", "JavaScript", "Python", "PostgreSQL"]
  },
  {
    id: 3,
    title: "پردازش زبان طبیعی (NLP) با پایتون",
    description: "تحلیل متن و ساخت سیستم‌های هوشمند پردازش زبان",
    icon: MessageSquare,
    duration: "6 هفته",
    students: 80,
    rating: 4.9,
    price: "2,000,000",
    level: "متوسط",
    projects: ["تحلیل احساسات", "چت‌بات هوشمند", "خلاصه‌ساز متن"],
    skills: ["NLTK", "SpaCy", "Transformers", "Python", "TensorFlow"]
  }
]

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)

  const handleEnrollClick = (course) => {
    setSelectedCourse(course)
    setIsPaymentModalOpen(true)
  }

  const closePaymentModal = () => {
    setIsPaymentModalOpen(false)
    setSelectedCourse(null)
  }
  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            دوره‌های تخصصی ما
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            دوره‌های پروژه‌محور و کاربردی که شما را برای ورود به بازار کار آماده می‌کنند
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const IconComponent = course.icon
            return (
              <div key={course.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                {/* Course Header */}
                <div className="p-6 border-b">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                      <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      {course.level}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Course Stats */}
                <div className="p-6 border-b bg-gray-50">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <Clock className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                      <p className="text-sm font-medium text-gray-900">{course.duration}</p>
                      <p className="text-xs text-gray-500">مدت دوره</p>
                    </div>
                    <div>
                      <Users className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                      <p className="text-sm font-medium text-gray-900">{course.students}</p>
                      <p className="text-xs text-gray-500">دانشجو</p>
                    </div>
                    <div>
                      <Star className="h-5 w-5 text-yellow-400 mx-auto mb-1 fill-current" />
                      <p className="text-sm font-medium text-gray-900">{course.rating}</p>
                      <p className="text-xs text-gray-500">امتیاز</p>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="p-6 border-b">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">مهارت‌های آموخته شده:</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.skills.map((skill, index) => (
                      <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="p-6 border-b">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">پروژه‌های عملی:</h4>
                  <ul className="space-y-2">
                    {course.projects.map((project, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price and CTA */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">{course.price.toLocaleString()}</span>
                      <span className="text-sm text-gray-500 mr-1">تومان</span>
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 group" onClick={() => handleEnrollClick(course)}>
                    ثبت‌نام در دوره
                    <ArrowRight className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            نمی‌دانید کدام دوره برای شما مناسب است؟
          </p>
          <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50">
            مشاوره رایگان دریافت کنید
          </Button>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={closePaymentModal}
        course={selectedCourse}
      />
    </section>
  )
}

