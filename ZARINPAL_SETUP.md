# راهنمای راه‌اندازی زرین‌پال

## مراحل راه‌اندازی:

### 1. ثبت‌نام در زرین‌پال
- به سایت [zarinpal.com](https://zarinpal.com) مراجعه کنید
- روی "ثبت‌نام" کلیک کنید
- اطلاعات کسب‌وکار خود را وارد کنید
- مدارک مورد نیاز را آپلود کنید

### 2. دریافت Merchant ID
- پس از تأیید حساب، وارد پنل کاربری شوید
- از منوی "تنظیمات" > "اطلاعات درگاه" Merchant ID خود را کپی کنید

### 3. تنظیم متغیرهای محیطی
- فایل `.env` را در ریشه پروژه ایجاد کنید
- محتوای زیر را در آن قرار دهید:

```env
REACT_APP_ZARINPAL_MERCHANT_ID=YOUR_MERCHANT_ID_HERE
REACT_APP_API_BASE_URL=https://your-domain.com/api
REACT_APP_ENVIRONMENT=production
```

### 4. راه‌اندازی Backend API
شما نیاز به یک API در بک‌اند دارید که درخواست‌های پرداخت را پردازش کند:

#### Endpoint: `/api/payment/request`
```javascript
// مثال با Node.js/Express
app.post('/api/payment/request', async (req, res) => {
  const { merchant_id, amount, description, callback_url, metadata } = req.body;
  
  try {
    const response = await fetch('https://api.zarinpal.com/pg/v4/payment/request.json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        merchant_id,
        amount,
        description,
        callback_url,
        metadata
      })
    });
    
    const result = await response.json();
    
    if (result.data && result.data.code === 100) {
      res.json({
        success: true,
        authority: result.data.authority
      });
    } else {
      res.json({
        success: false,
        message: 'خطا در ایجاد درخواست پرداخت'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'خطای سرور'
    });
  }
});
```

#### Endpoint: `/api/payment/verify`
```javascript
app.post('/api/payment/verify', async (req, res) => {
  const { authority, amount } = req.body;
  
  try {
    const response = await fetch('https://api.zarinpal.com/pg/v4/payment/verify.json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        merchant_id: process.env.ZARINPAL_MERCHANT_ID,
        authority,
        amount
      })
    });
    
    const result = await response.json();
    
    if (result.data && result.data.code === 100) {
      // پرداخت موفق - اینجا کاربر را به دوره دسترسی دهید
      res.json({
        success: true,
        ref_id: result.data.ref_id
      });
    } else {
      res.json({
        success: false,
        message: 'پرداخت ناموفق'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'خطای سرور'
    });
  }
});
```

### 5. تنظیم Callback URL
در پنل زرین‌پال، آدرس Callback URL خود را به `https://your-domain.com/payment/verify` تنظیم کنید.

### 6. تست پرداخت
- برای تست، از Merchant ID تست زرین‌پال استفاده کنید: `XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX`
- در محیط تولید، Merchant ID واقعی خود را استفاده کنید

## نکات مهم:
- همیشه مبلغ را بر حسب ریال (نه تومان) به زرین‌پال ارسال کنید
- SSL Certificate برای سایت خود فعال کنید
- درخواست‌های پرداخت را در بک‌اند پردازش کنید، نه فرانت‌اند
- همیشه پرداخت را در مرحله verify تأیید کنید

## پشتیبانی:
در صورت بروز مشکل، با پشتیبانی زرین‌پال تماس بگیرید یا به مستندات رسمی مراجعه کنید:
https://docs.zarinpal.com/

