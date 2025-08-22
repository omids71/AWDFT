import { 
  Zap, 
  Users, 
  Award, 
  Clock, 
  MessageCircle, 
  Laptop,
  CheckCircle,
  TrendingUp
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: "پروژه‌محور و کاربردی",
    description: "تمام دوره‌ها بر اساس پروژه‌های واقعی طراحی شده‌اند تا بتوانید مهارت‌های عملی کسب کنید."
  },
  {
    icon: Users,
    title: "پشتیبانی فعال",
    description: "دسترسی مستقیم به اساتید و منتورها برای پاسخ به سوالات و راهنمایی در طول دوره."
  },
  {
    icon: Award,
    title: "گواهینامه معتبر",
    description: "دریافت گواهینامه معتبر پس از اتمام موفقیت‌آمیز هر دوره که در بازار کار شناخته شده است."
  },
  {
    icon: Clock,
    title: "یادگیری انعطاف‌پذیر",
    description: "امکان یادگیری در زمان دلخواه با دسترسی مادام‌العمر به محتوای دوره‌ها."
  },
  {
    icon: MessageCircle,
    title: "جامعه فعال",
    description: "عضویت در جامعه‌ای از دانشجویان و فارغ‌التحصیلان برای تبادل تجربه و شبکه‌سازی."
  },
  {
    icon: Laptop,
    title: "محتوای به‌روز",
    description: "محتوای دوره‌ها به صورت مداوم بر اساس آخرین تکنولوژی‌ها و نیازهای بازار به‌روزرسانی می‌شود."
  },
  {
    icon: CheckCircle,
    title: "تضمین کیفیت",
    description: "تضمین بازگشت وجه در صورت عدم رضایت از کیفیت آموزش در 30 روز اول."
  },
  {
    icon: TrendingUp,
    title: "مسیر شغلی",
    description: "راهنمایی برای ورود به بازار کار و کمک در یافتن فرصت‌های شغلی مناسب."
  }
]

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            چرا AWDFT را انتخاب کنید؟
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ما با رویکردی نوآورانه و متمرکز بر نیازهای واقعی بازار کار، بهترین تجربه یادگیری را برای شما فراهم می‌کنیم
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div 
                key={index} 
                className="text-center group hover:bg-blue-50 p-6 rounded-2xl transition-all duration-300 hover:shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">دانشجوی موفق</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-100">رضایت دانشجویان</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">80%</div>
              <div className="text-blue-100">موفقیت در استخدام</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">پشتیبانی</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

