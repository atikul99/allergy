import { useState } from 'react'
import heroImg from './assets/hero.png'
//import './App.css'

function App() {

  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState('idle');

  const productPrice = 900;
  const deliveryCharge = 100;

  const subtotal = quantity * productPrice;
  const total = subtotal + deliveryCharge;

  // Increment
  const increment = () => {
    setQuantity((prev) => prev + 1);
  };

  // Decrement
  const decrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };


  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('loading');

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, quantity }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error();
      setStatus('success');
      form.reset();
      setQuantity(1);
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <div className='bg-green-700 text-center px-5 pt-8 pb-10 text-white'>
        <div className='max-w-3xl mx-auto'>
          <h1 className="text-xl sm:text-2xl font-bold leading-relaxed">মাত্র <span className="text-yellow-300">৫-৭ দিন সেবনেই</span> এলার্জি ও চুলকানি আপনার শরীর থেকে কমতে শুরু করবে ইনশাআল্লাহ। <span className="text-yellow-300">আমাদের এই এলার্জি বিনাশ</span> টি প্রায় ২০ টি A গ্রেড সম্পূর্ণ প্রাকৃতিক ভেষজ উপাদান দিয়ে তৈরি।</h1>
          <div className="mt-6 mx-auto w-56 sm:w-64 rounded-xl border-2 border-white/80 bg-gradient-to-br from-lime-200 to-amber-200 p-3 shadow-lg">
            <svg className="w-full h-auto"><use href="#bottle"/></svg>
          </div>
          <a href="#order" className="inline-block mt-6 bg-yellow-400 text-black font-bold px-5 py-2 rounded-lg border-2 border-yellow-600 hover:bg-yellow-300">👉 অর্ডার করতে চাই</a>
          <div>
            <a href="tel:01833649480" className="inline-block mt-3 bg-g2 border border-white/60 px-5 py-1.5 rounded-lg font-semibold">📞 01833649480</a>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <section className="px-5 py-8 text-center">
        <h2 className="text-xl font-bold text-g1">আমাদের এই এলার্জি বিনাশের উপকারিতা</h2>
        <div className="w-40 h-0.5 bg-g3 mx-auto mt-2 mb-6"></div>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-left text-[15px] font-medium max-w-xl mx-auto">
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>চুলকানি এলার্জি দূর করে।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>চোখের এলার্জি দূর করে।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>রক্ত এলার্জি দূর করে।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>মাথার চামড়ার ছোট ছোট এলার্জি দূর করে।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>কোল্ড এলার্জির সমাধান করে।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>ত্বকের চুলকানি সহ যাবতীয় এলার্জি দূর করে ইনশাআল্লাহ।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>পুরাতন এলার্জির সমাধান করে।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>প্রাপ্তবয়স্ক পুরুষ-মহিলা, বৃদ্ধ খেতে পারবে।</li>
          <li className="flex gap-2"><svg className="w-5 h-5 shrink-0 mt-0.5"><use href="#chk"/></svg>এলার্জি জনিত হাঁচি-কাশি দূর করে।</li>
        </ul>
        <a href="#order" className="inline-block mt-6 bg-yellow-400 text-black font-bold px-5 py-2 rounded-lg border-2 border-yellow-600">👉 অর্ডার করতে চাই</a>
      </section>


      {/* Gallery */}
      <section className="bg-green-700 px-5 py-8 text-center">
        <div className='max-w-3xl mx-auto'>
          <h2 className="inline-block text-white font-bold border border-dashed border-yellow-400 rounded-lg px-4 py-2 bg-g2/60">প্রাকৃতিকভাবে এলার্জি ও চুলকানির স্থায়ী সমাধান</h2>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="rounded-xl border-2 border-white/80 bg-gradient-to-br from-lime-200 to-amber-100 p-3"><svg className="w-full h-auto"><use href="#bottle"/></svg></div>
            <div className="rounded-xl border-2 border-white/80 bg-gradient-to-br from-amber-100 to-orange-200 p-3"><svg className="w-full h-auto"><use href="#bottle"/></svg></div>
          </div>
        </div>
      </section>


      {/* Reviews */}
      <section className="px-5 py-8 text-center">
        <div className='max-w-3xl mx-auto'>
          <h2 className="text-xl font-bold text-green-700">সম্মানিত কাস্টমার রিভিউ সমূহ</h2>
          <div className="w-40 h-0.5 bg-g3 mx-auto mt-2 mb-6"></div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border-2 border-g3 bg-amber-100 p-1.5"><svg className="w-full h-auto"><use href="#bottle"/></svg></div>
            <div className="rounded-lg border-2 border-g3 bg-lime-100 p-1.5"><svg className="w-full h-auto"><use href="#bottle"/></svg></div>
            <div className="rounded-lg border-2 border-g3 bg-lime-100 p-1.5"><svg className="w-full h-auto"><use href="#bottle"/></svg></div>
          </div>
        </div>
      </section>

      {/* Call band */}
      <section className="bg-green-700 text-white text-center px-5 py-6">
        <p className="text-lg font-bold">ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন</p>
        <a href="tel:01833649480" className="inline-block mt-3 bg-white text-green-700 font-semibold px-5 py-1.5 rounded-lg">📞 01833649480</a>
      </section>

      {/* Price */}
      <section className="px-5 py-8 text-center">
        <p className="text-xl font-bold text-red-600">১ ফাইল রেগুলার মূল্য <span className="line-through">১৫৫০</span> টাকা</p>
        <p className="text-2xl font-bold mt-2">অফার মূল্য <span className="text-green-700">৯০০</span> টাকা</p>
        <p className="inline-block mt-3 bg-green-700 text-white font-semibold rounded-full px-5 py-1.5">সারা বাংলাদেশে ডেলিভারি চার্জ মাত্র ১০০ টাকা</p>
      </section>


      {/* Order form */}
      <section id="order" className="bg-gradient-to-b from-lime-200 to-green-500 px-4 py-8">
        <div className='max-w-3xl mx-auto'>
        <h2 className="text-center font-bold text-g1 border border-dashed border-yellow-500 bg-cream rounded-lg px-3 py-2 mb-5">অর্ডার করতে নিচের ফর্মটি পূরণ করুন</h2>
        <form onSubmit={handleSubmit} id="f" className="bg-white rounded-xl shadow p-5 space-y-4">
          <h3 className="font-bold text-lg">বিলিং ডিটেইলস</h3>
          <label className="block text-sm font-medium">আপনার নাম *
            <input name="name" required className="mt-1 w-full border rounded-lg border-green-200 px-3 py-2 focus:outline-none" placeholder="আপনার নাম লিখুন" />
          </label>
          <label className="block text-sm font-medium">আপনার মোবাইল নম্বর *
            <input name="phone" required pattern="01[3-9][0-9]{8}" inputMode="numeric" className="mt-1 w-full border rounded-lg border-green-200 px-3 py-2 focus:outline-none" placeholder="01XXXXXXXXX" />
          </label>
          <label className="block text-sm font-medium">আপনার সম্পূর্ণ ঠিকানা *
            <textarea name="address" required rows="2" className="mt-1 w-full border rounded-lg border-green-200 px-3 py-2 focus:outline-none" placeholder="গ্রাম/মহল্লা, থানা, জেলা"></textarea></label>

          <div className="border rounded-lg border-green-200 p-3 text-sm space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-semibold">এলার্জি বিনাশ (১ ফাইল)</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={decrement}
                  disabled={quantity <= 1}
                  id="m"
                  className="w-8 h-8 rounded bg-slate-200 font-bold cursor-pointer"
                > − </button>
                <span id="q" className="w-6 text-center font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={increment}
                  id="p"
                  className="w-8 h-8 rounded bg-slate-200 font-bold cursor-pointer"
                >+</button>
              </div>
            </div>
            <div className="flex justify-between">
              <span>সাবটোটাল</span>
              <span id="sub">৳{subtotal}</span>
              </div>
            <div className="flex justify-between">
              <span>ডেলিভারি চার্জ</span>
              <span>৳{deliveryCharge}</span>
            </div>
            <div className="flex justify-between font-bold text-base border-t border-green-200 pt-2">
              <span>সর্বমোট</span>
              <span id="tot">৳{total}</span>
            </div>
            <p className="text-xs text-slate-500">ক্যাশ অন ডেলিভারি – পণ্য হাতে পেয়ে টাকা পরিশোধ করুন।</p>
          </div>
          <button
            disabled={status === 'loading'}
            className="w-full bg-green-600 hover:bg-g1 text-white font-bold py-3 rounded-lg text-lg cursor-pointer">
            {status === 'loading' ? 'পাঠানো হচ্ছে...' : 'অর্ডার কনফার্ম করুন'}
          </button>

          {status === 'success' && (
            <p className="text-center text-green-600 font-semibold">
              ধন্যবাদ! আপনার অর্ডার গ্রহণ করা হয়েছে, শীঘ্রই আমরা কল করবো।
            </p>
          )}

          {status === 'error' && (
            <p className="text-center text-red-600 font-semibold">
              দুঃখিত, অর্ডার পাঠানো যায়নি। আবার চেষ্টা করুন।
            </p>
          )}

        </form>
        </div>
      </section>

      <footer className="bg-green-600 text-white/80 text-center text-sm py-4">© ২০২৬ নেচারাল হার্বস। সর্বস্বত্ব সংরক্ষিত।</footer>

    </>
  )
}

export default App
