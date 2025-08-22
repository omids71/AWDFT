import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { X, CreditCard, Shield, CheckCircle } from 'lucide-react'

export default function PaymentModal({ isOpen, onClose, course }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  if (!isOpen) return null

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePayment = async () => {
    setIsLoading(true)
    
    try {
      // اینجا کد اتصال به زرین‌پال قرار می‌گیرد
      // شما فقط نیاز دارید MERCHANT_ID خودتان را در فایل .env قرار دهید
      const paymentData = {
        merchant_id: process.env.REACT_APP_ZARINPAL_MERCHANT_ID || 'YOUR_MERCHANT_ID_HERE',
        amount: course.price.replace(/,/g, ''), // حذف کاما از قیمت
        description: `خرید دوره ${course.title}`,
        callback_url: `${window.location.origin}/payment/verify`,
        metadata: {
          email: formData.email,
          mobile: formData.phone
        }
      }

      // درخواست به API زرین‌پال
      const response = await fetch('/api/payment/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData)
      })

      const result = await response.json()
      
      if (result.success) {
        // هدایت به درگاه پرداخت زرین‌پال
        window.location.href = `https://www.zarinpal.com/pg/StartPay/${result.authority}`
      } else {
        alert('خطا در اتصال به درگاه پرداخت')
      }
    } catch (error) {
      console.error('Payment error:', error)
      alert('خطا در پردازش پرداخت')
    }
    
    setIsLoading(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">تکمیل خرید</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Course Info */}
        <div className="p-6 border-b bg-gray-50">
          <h3 className="font-semibold text-gray-900 mb-2">{course?.title}</h3>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">قیمت:</span>
            <span className="text-2xl font-bold text-blue-600">
              {course?.price?.toLocaleString()} تومان
            </span>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نام و نام خانوادگی *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="example@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              شماره موبایل *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="09123456789"
              required
            />
          </div>

          {/* Security Info */}
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-green-800">پرداخت امن</span>
            </div>
            <p className="text-xs text-green-700">
              پرداخت شما از طریق درگاه امن زرین‌پال انجام می‌شود
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-900">مزایای خرید:</h4>
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>دسترسی مادام‌العمر به دوره</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>گواهینامه معتبر پایان دوره</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>پشتیبانی فعال اساتید</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>تضمین بازگشت وجه 30 روزه</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t">
          <Button 
            onClick={handlePayment}
            disabled={!formData.name || !formData.email || !formData.phone || isLoading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                در حال پردازش...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <CreditCard className="h-5 w-5 mr-2" />
                پرداخت {course?.price?.toLocaleString()} تومان
              </div>
            )}
          </Button>
          <p className="text-xs text-gray-500 text-center mt-2">
            با کلیک بر روی دکمه پرداخت، شرایط و قوانین را می‌پذیرید
          </p>
        </div>
      </div>
    </div>
  )
}

