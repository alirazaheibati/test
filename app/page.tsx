
import head from './file.png'
import Image from "next/image";
import doc from './6cec1f30-7ee9-4826-9ada-d72a3ecc5249.jpeg'

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800 font-sans flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] overflow-hidden">
        <Image
          src={head}
          alt="Neurology Background"
          className="w-full h-full object-cover "
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-black text-center px-6">
          <h1 className="text-5xl font-bold drop-shadow-xl">دکتر پرویز هیتی</h1>
          <p className="text-2xl mt-4 drop-shadow-md">فلوشیپ مغز و اعصاب</p>
        </div>
      </section>

      {/* Booking Section */}
      <section className="w-full px-6 py-16 bg-gradient-to-b from-blue-50 to-white text-center">
        <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-2xl border border-gray-200">
          {/* Doctor Profile Image Placeholder */}
          <div className="mb-8">
            <Image
              src={doc}
              alt="Dr. Heiti profile"
              className="w-36 h-36 mx-auto rounded-full object-cover border-4 border-blue-300 shadow-md"
            />
          </div>

          <h2 className="text-3xl font-bold text-blue-800 mb-6">رزرو نوبت آنلاین</h2>
          <p className="text-gray-600 mb-10">برای رزرو نوبت، اطلاعات زیر را وارد کرده و ارسال کنید. ما در کوتاه‌ترین زمان با شما تماس می‌گیریم.</p>
          <form className="space-y-6">
            <input
              type="text"
              placeholder="نام کامل شما"
              className="w-full border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="tel"
              placeholder="شماره تماس"
              className="w-full border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="date"
              className="w-full border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-4 rounded-xl transition duration-300"
            >
              ارسال نوبت
            </button>
          </form>
        </div>
      </section>

      {/* Contact Section */}
      <footer className="w-full py-10 bg-gray-100 text-center text-sm text-gray-700 border-t">
        <p className="mb-2">برای ارتباط سریع:</p>
        <div className="space-x-4 rtl:space-x-reverse">
          <a href="tel:+989123456789" className="text-blue-600 font-semibold hover:underline">0912 345 6789</a>
          <span>|</span>
          <a href="https://wa.me/989123456789" className="text-green-600 font-semibold hover:underline">پیام در واتساپ</a>
        </div>
      </footer>
    </main>
  );
}

