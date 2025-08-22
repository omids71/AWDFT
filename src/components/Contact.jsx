import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // شبیه‌سازی ارسال فرم
    setTimeout(() => {
      alert('پیام شما با موفقیت ارسال شد. در اسرع وقت با شما تماس خواهیم گرفت.')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setIsSubmitting(false)
    }, 2000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "ایمیل",
      value: "info@awdft.ir",
      description: "برای سوالات عمومی و پشتیبانی"
    },
    {
      icon: Phone,
      title: "تلفن",
      value: "021-12345678",
      description: "پاسخگویی در ساعات اداری"
    },
    {
      icon: MapPin,
      title: "آدرس",
      value: "تهران، ایران",
      description: "دفتر مرکزی AWDFT"
    },
    {
      icon: Clock,
      title: "ساعات کاری",
      value: "شنبه تا چهارشنبه، 9 تا 17",
      description: "پشتیبانی آنلاین 24/7"
    }
  ]

  const faqs = [
    {
      question: "آیا دوره‌ها گواهینامه دارند؟",
      answer: "بله، پس از اتمام موفقیت‌آمیز هر دوره، گواهینامه معتبر دریافت خواهید کرد."
    },
    {
      question: "آیا امکان بازپرداخت وجود دارد؟",
      answer: "بله، در صورت عدم رضایت در 30 روز اول، وجه شما بازگردانده می‌شود."
    },
    {
      question: "چگونه می‌توانم با اساتید ارتباط برقرار کنم؟",
      answer: "از طریق پلتفرم آموزشی، گروه‌های تلگرام و جلسات آنلاین می‌توانید با اساتید در ارتباط باشید."
    },
    {
      question: "آیا دوره‌ها به صورت زنده برگزار می‌شوند؟",
      answer: "دوره‌ها شامل ویدئوهای ضبط شده و جلسات زنده پرسش و پاسخ هستند."
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            تماس با ما
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            سوالی دارید یا نیاز به راهنمایی؟ ما اینجا هستیم تا به شما کمک کنیم. از طریق راه‌های زیر می‌توانید با ما در ارتباط باشید.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                پیام خود را ارسال کنید
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نام و نام خانوادگی *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="نام کامل خود را وارد کنید"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ایمیل *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="example@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    موضوع *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">موضوع پیام را انتخاب کنید</option>
                    <option value="course-info">اطلاعات دوره‌ها</option>
                    <option value="technical-support">پشتیبانی فنی</option>
                    <option value="payment">مسائل پرداخت</option>
                    <option value="partnership">همکاری</option>
                    <option value="other">سایر موارد</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    پیام *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="پیام خود را اینجا بنویسید..."
                    required
                  ></textarea>
                </div>

                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 py-3"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      در حال ارسال...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Send className="h-5 w-5 mr-2" />
                      ارسال پیام
                    </div>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Info & FAQ */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                اطلاعات تماس
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-blue-600" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{info.title}</h4>
                        <p className="text-blue-600 font-medium">{info.value}</p>
                        <p className="text-sm text-gray-600">{info.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Social Media */}
              <div className="mt-8 pt-6 border-t">
                <h4 className="font-semibold text-gray-900 mb-4">شبکه‌های اجتماعی</h4>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors">
                    <Instagram className="h-5 w-5 text-gray-600 hover:text-blue-600" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors">
                    <Linkedin className="h-5 w-5 text-gray-600 hover:text-blue-600" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors">
                    <Twitter className="h-5 w-5 text-gray-600 hover:text-blue-600" />
                  </a>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                سوالات متداول
              </h3>
              
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                      <MessageCircle className="h-4 w-4 text-blue-600 mr-2" />
                      {faq.question}
                    </h4>
                    <p className="text-sm text-gray-600 pr-6">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

