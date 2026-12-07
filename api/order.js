// api/order.js
const PRICE = 900;
const DELIVERY = 100;
const MAX_QTY = 20;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { TG_TOKEN, TG_CHAT_ID } = process.env;
  if (!TG_TOKEN || !TG_CHAT_ID) {
    console.error('Missing TG_TOKEN or TG_CHAT_ID');
    return res.status(500).json({ ok: false, error: 'Server config error' });
  }

  const body = req.body || {};

  // honeypot: বট হলে চুপচাপ সফল দেখাও
  if (body.website) return res.status(200).json({ ok: true });

  const name = String(body.name || '').trim().slice(0, 100);
  const phone = String(body.phone || '').trim();
  const address = String(body.address || '').trim().slice(0, 300);

  if (!name || !address || !/^01[3-9][0-9]{8}$/.test(phone)) {
    return res.status(400).json({ ok: false, error: 'ভুল তথ্য' });
  }

  const qty = Math.min(Math.max(parseInt(body.quantity) || 1, 1), MAX_QTY);
  const subtotal = PRICE * qty;
  const total = subtotal + DELIVERY;

  const text =
`🛒 নতুন অর্ডার!
নাম: ${name}
মোবাইল: ${phone}
ঠিকানা: ${address}
পণ্য: এলার্জি বিনাশ × ${qty}
সাবটোটাল: ৳${subtotal}
ডেলিভারি: ৳${DELIVERY}
সর্বমোট: ৳${total}
(ক্যাশ অন ডেলিভারি)`;

  // ব্যাকআপ: Telegram ফেইল করলেও Vercel logs-এ অর্ডার থাকবে
  console.log('ORDER', JSON.stringify({ name, phone, address, qty, total }));

  try {
    const r = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TG_CHAT_ID, text }),
    });
    if (!r.ok) throw new Error(`Telegram ${r.status}: ${await r.text()}`);

    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: 'পাঠানো যায়নি' });
  }
}