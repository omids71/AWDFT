import { Users, Target, Award, Heart, Code, Brain, Zap, Globe } from 'lucide-react'

const team = [
  {
    name: "امید",
    role: "بنیان‌گذار و مدرس ارشد",
    description: "متخصص هوش مصنوعی و توسعه وب با بیش از 5 سال تجربه",
    skills: ["Python", "JavaScript", "Machine Learning", "React", "Django"]
  }
]

const values = [
  {
    icon: Target,
    title: "هدفمندی",
    description: "تمرکز بر آموزش مهارت‌های کاربردی و مورد نیاز بازار کار"
  },
  {
    icon: Heart,
    title: "کیفیت",
    description: "ارائه بالاترین کیفیت آموزش با محتوای به‌روز و جامع"
  },
  {
    icon: Users,
    title: "جامعه‌محوری",
    description: "ایجاد جامعه‌ای فعال از یادگیرندگان و متخصصان"
  },
  {
    icon: Zap,
    title: "نوآوری",
    description: "استفاده از روش‌های نوین و تکنولوژی‌های پیشرفته در آموزش"
  }
]

const stats = [
  { number: "500+", label: "دانشجوی موفق" },
  { number: "3", label: "دوره تخصصی" },
  { number: "95%", label: "رضایت دانشجویان" },
  { number: "80%", label: "موفقیت در استخدام" }
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            درباره AWDFT
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ما با هدف ایجاد تحولی در آموزش فناوری در ایران، پلتفرمی را طراحی کرده‌ایم که بهترین تجربه یادگیری را برای علاقه‌مندان به هوش مصنوعی و توسعه وب فراهم می‌کند.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-blue-50 p-8 rounded-2xl">
            <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">ماموریت ما</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              ماموریت ما آموزش مهارت‌های عملی و کاربردی در حوزه‌های هوش مصنوعی و توسعه وب است تا افراد بتوانند با اطمینان وارد بازار کار شوند و در مسیر شغلی خود موفق باشند. ما بر این باوریم که آموزش باید پروژه‌محور، به‌روز و متناسب با نیازهای واقعی صنعت باشد.
            </p>
          </div>

          <div className="bg-indigo-50 p-8 rounded-2xl">
            <div className="flex items-center mb-4">
              <Globe className="h-8 w-8 text-indigo-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">چشم‌انداز ما</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              چشم‌انداز ما تبدیل شدن به پیشرو در آموزش فناوری در ایران و منطقه است. ما می‌خواهیم پلی میان دانش تئوری و کاربرد عملی باشیم و نسلی از متخصصان ماهر و خلاق تربیت کنیم که بتوانند در عرصه جهانی فناوری رقابت کنند.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            ارزش‌های ما
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4 group-hover:bg-blue-200 transition-colors">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            تیم ما
          </h3>
          <div className="flex justify-center">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 max-w-md">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h4>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
                
                <div>
                  <h5 className="text-sm font-semibold text-gray-900 mb-3">تخصص‌ها:</h5>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-white">
          <h3 className="text-3xl font-bold text-center mb-12">
            دستاوردهای ما
          </h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            چرا AWDFT را انتخاب کنید؟
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Code className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                آموزش عملی
              </h4>
              <p className="text-gray-600 text-sm">
                تمام دوره‌ها بر اساس پروژه‌های واقعی و کاربردی طراحی شده‌اند
              </p>
            </div>
            <div className="text-center">
              <Brain className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                محتوای به‌روز
              </h4>
              <p className="text-gray-600 text-sm">
                محتوای دوره‌ها مطابق با آخرین تکنولوژی‌ها و نیازهای بازار
              </p>
            </div>
            <div className="text-center">
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                پشتیبانی قوی
              </h4>
              <p className="text-gray-600 text-sm">
                دسترسی مستقیم به اساتید و پشتیبانی فعال در طول دوره
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

