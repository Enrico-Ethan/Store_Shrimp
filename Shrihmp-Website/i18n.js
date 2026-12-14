(() => {
  "use strict";

  const LANGUAGE_KEY = "shrihmp-language-v1";
  const english = {
    "title.home": "Shrihmp Fresh | Harvested Taiwan Shrimp",
    "title.catalog": "Shrimp & Prawn Catalog | Shrihmp",
    "title.combos": "Shrimp Combo Collection | Shrihmp",
    "title.checkout": "Checkout Demo | Shrihmp",
    "title.shipping": "Shipping Info | Shrihmp",
    "title.about": "About Shrihmp | Company Overview",
    "meta.home": "Fresh, sweet, flash-frozen shrimp from Taiwan's coastal farms.",
    "meta.catalog": "Explore Shrihmp's flash-frozen shrimp and prawn catalog.",
    "meta.combos": "Discover Shrihmp shrimp combo packs for everyday meals and gatherings.",
    "meta.checkout": "Review your Shrihmp demo order and delivery details.",
    "meta.shipping": "Shrihmp shipping and delivery information for frozen Taiwanese shrimp orders.",
    "meta.about": "Learn about Shrihmp Seafood Co., Ltd. and its Taiwanese coastal farming roots."
  };
  const translations = {
    "zh-TW": {
      "title.home": "Shrihmp 鮮蝦直送｜台灣沿海鮮蝦",
      "title.catalog": "鮮蝦與明蝦商品目錄｜Shrihmp",
      "title.combos": "蝦類組合精選｜Shrihmp",
      "title.checkout": "結帳示範｜Shrihmp",
      "title.shipping": "配送資訊｜Shrihmp",
      "title.about": "關於 Shrihmp｜公司介紹",
      "meta.home": "嚴選台灣沿海養殖鮮蝦，急速冷凍鎖住鮮甜，直送到府。",
      "meta.catalog": "瀏覽 Shrihmp 急速冷凍鮮蝦與明蝦商品目錄。",
      "meta.combos": "探索適合日常料理與聚餐分享的 Shrihmp 蝦類組合。",
      "meta.checkout": "查看 Shrihmp 示範訂單並填寫配送資訊。",
      "meta.shipping": "查看 Shrihmp 冷凍鮮蝦配送方式與收貨資訊。",
      "meta.about": "認識 Shrihmp 海鮮及其台灣沿海養殖故事。",
      "Main navigation": "主要導覽",
      "Shrihmp": "Shrihmp",
      "Open menu": "開啟選單",
      "Close menu": "關閉選單",
      "Shopping cart": "購物車",
      "Cart ({count})": "購物車（{count}）",
      "Shopping cart, {count} item(s)": "購物車，共 {count} 件商品",
      "Language": "語言",
      "English": "English",
      "Traditional Chinese (Taiwan)": "繁體中文（台灣）",
      "Checkout": "結帳",
      "Home": "首頁",
      "Catalog": "商品目錄",
      "Combos": "組合優惠",
      "Shipping Info": "配送資訊",
      "About Us": "關於我們",
      "Shrihmp Seafood. Fresh Taiwan Shrimp & Coastal Selections.": "Shrihmp 海鮮｜台灣鮮蝦與沿海嚴選",
      "Shrihmp Seafood Co., Ltd. All Rights Reserved.": "Shrihmp 海鮮有限公司，版權所有。",
      "From Taiwan's Coast to Your Kitchen.": "從台灣海岸，鮮送到您家廚房。",
      "Direct From Taiwan Coastal Farms": "台灣沿海養殖，鮮味直送",
      "Fresh, Sweet, Flash-Frozen Shrimp Straight to Your Kitchen.": "鮮甜急速冷凍鮮蝦，產地直送您家廚房。",
      "Harvested at peak maturity and locked in freshness within hours. Explore our clean, antibiotic-free shrimp selections and curated family packs designed for effortless home cooking.": "鮮蝦成熟採收後數小時內急速冷凍，鎖住鮮度。嚴選無抗生素鮮蝦與家庭組合，讓您在家輕鬆料理。",
      "Buy Now ↗": "立即選購 ↗",
      "How We Harvest": "我們的採收方式",
      "Our Story": "品牌故事",
      "Quality Highlights": "品質特色",
      "Why Home Cooks Choose Us": "在家料理，安心選擇",
      "Rapid Harvest-to-Freeze:": "快速採收急速冷凍：",
      "Preserves firm texture and natural ocean sweetness.": "保留鮮蝦扎實口感與自然鮮甜。",
      "Clean Aquaculture:": "潔淨養殖：",
      "Raised in monitored coastal ponds with zero harmful additives.": "於沿海養殖池妥善管理，不添加有害物質。",
      "Cold-Chain Delivery:": "低溫配送：",
      "Shipped frozen in insulated packaging straight to your door.": "以保冷包裝冷凍配送，直送到府。",
      "Our Standards": "品質堅持",
      "Rooted in Coastal Craft & Cold-Chain Precision": "承襲沿海養殖技藝，講究冷鏈每個細節",
      "Great shrimp starts long before it reaches the pan. We partner directly with dedicated coastal aquaculture farms in Taiwan, prioritizing water quality, responsible density, and clean feed.": "好蝦從下鍋前就開始講究。我們與台灣沿海養殖夥伴合作，重視水質、適當養殖密度與潔淨飼料。",
      "Every batch is sorted, rinsed, and flash-frozen immediately after harvest so your kitchen receives seafood that tastes just-caught—without the guesswork of wet-market shopping.": "每批鮮蝦採收後立即挑選、清洗並急速冷凍，讓您在家也能品嚐如同現撈般的鮮味。",
      "1. Monitored Ponds": "1. 嚴謹管理養殖池",
      "Strict water-quality checks ensure healthy growth and clean flavor.": "定期檢測水質，維持健康生長與純淨風味。",
      "2. Instant Flash-Freeze": "2. 採收後立即急速冷凍",
      "Locks in cellular moisture so shrimp stay snappy, never mushy.": "鎖住水分與彈嫩口感，不軟爛。",
      "3. Ready-to-Store Packs": "3. 方便保存的包裝",
      "Portioned packaging fits neatly into standard home freezers.": "份量分裝，輕鬆收納於家用冷凍庫。",
      "4. Direct Logistics": "4. 低溫直送",
      "Temperature-controlled delivery from cold storage to your doorstep.": "從冷藏倉儲到府，全程妥善控溫。",
      "History & Backstory": "品牌沿革",
      "The Story Behind Shrihmp": "Shrihmp 的品牌故事",
      "From a Small Coastal Farm to Your Kitchen": "從沿海小農場，到您的餐桌",
      "Founded in 1998, Shrihmp began with a simple belief: great seafood should never have to travel far from its roots to deliver exceptional freshness.": "Shrihmp 的故事始於 1998 年，源自一個簡單的信念：好海鮮不必遠離產地，也能將鮮美送到您手中。",
      "Our story began in a small coastal village in Yunlin, Taiwan, where the Lin family had spent generations working alongside the sea. What started as a modest family-run shrimp farm gradually became a lifelong commitment to producing high-quality, responsibly raised seafood.": "故事從台灣雲林的沿海小村落開始。林家世代以海為伴，從家庭經營的小型蝦場出發，逐步投入高品質、負責任的海鮮養殖。",
      "In the early days, the family supplied freshly harvested shrimp to nearby traditional markets and local seafood restaurants. Although customers loved the natural sweetness and firm texture of their shrimp, the family faced one recurring challenge: keeping the shrimp fresh during transportation.": "早年，家族將現撈鮮蝦供應給鄰近傳統市場與海鮮餐廳。顧客喜愛鮮蝦自然的甜味與扎實口感，但運送途中如何維持新鮮，始終是一項挑戰。",
      "At the time, traditional preservation and distribution methods often meant that seafood lost some of its original texture and flavor before reaching customers.": "當時的保存與配送方式，常讓海鮮在送達顧客手中前流失原有的口感與風味。",
      "Rather than accepting this limitation, the second generation of the Lin family began experimenting with modern freezing technology and improved cold-chain logistics.": "林家第二代不願受限於此，開始嘗試現代冷凍技術並改善冷鏈物流。",
      "In 2012, the family introduced its first flash-freezing facility, allowing freshly harvested shrimp to be processed and frozen within hours. This marked an important turning point for the business.": "2012 年，家族建置第一座急速冷凍設備，讓鮮蝦能在採收後數小時內完成處理與冷凍，為事業帶來重要轉變。",
      "By 2018, the family officially established Shrihmp, transforming a local aquaculture operation into a direct-to-consumer seafood brand.": "2018 年，家族正式創立 Shrihmp，將在地養殖事業發展為直接服務消費者的海鮮品牌。",
      "Today, Shrihmp combines traditional Taiwanese aquaculture knowledge with modern food-processing technology. We continue to work closely with local farms, carefully selecting each harvest and delivering quality seafood directly to households.": "如今，Shrihmp 結合台灣傳統養殖經驗與現代食品加工技術，持續與在地養殖夥伴合作，嚴選每批漁獲並將優質海鮮直送家庭。",
      "Our mission remains unchanged: to bring the natural sweetness of Taiwan's coastal harvest straight to your kitchen.": "我們的初心始終不變：將台灣沿海漁獲的自然鮮甜，直接送到您家廚房。",
      "Flash-Frozen at −35°C · Sustainably Harvested Catch": "−35°C 急速冷凍 · 永續嚴選漁獲",
      "Shrimp & Prawn Catalog": "鮮蝦與明蝦商品目錄",
      "Explore our clean, carefully sourced shrimp and prawns. Every variety is NT$271/kg. Open a product's details for origin, sourcing, flavor, and cooking tips.": "嚴選潔淨來源的鮮蝦與明蝦，每款示範價格為 NT$271／公斤。展開商品資訊，查看產地、來源、風味與料理建議。",
      "Search and category filters": "搜尋與分類篩選",
      "Search products": "搜尋商品",
      "Search name, type, flavor, origin, or cooking style…": "搜尋品名、種類、風味、產地或料理方式…",
      "Filter by category": "依種類篩選",
      "All (6)": "全部（6）",
      "Shrimp": "蝦類",
      "Prawn": "明蝦類",
      "Shrimp (3)": "蝦類（3）",
      "Prawn (3)": "明蝦類（3）",
      "Clear": "清除",
      "Shrimp and prawn products": "鮮蝦與明蝦商品",
      "No matching seafood found. Try another search or category.": "找不到符合條件的海鮮，請嘗試其他搜尋詞或分類。",
      "Shrimp Combo Collection": "蝦類組合精選",
      "More Shrimp, More Happiness!": "鮮蝦更多，歡樂加倍！",
      "Discover a variety of shrimp in one delicious combination. Perfect for every occasion, from everyday meals to special gatherings.": "一組嚐遍多種鮮蝦，無論日常餐桌或親友聚會，都能輕鬆享用。",
      "Our shrimp combo collection": "精選蝦類組合",
      "Choose a curated pack, then add it to your cart for checkout.": "挑選嚴選組合並加入購物車，即可前往結帳。",
      "Shrimp combo packages": "蝦類組合商品",
      "Happy Feast Combo Seafood Platter": "歡樂饗宴海鮮組合",
      "Shrihmp shrimp banner": "Shrihmp 鮮蝦品牌橫幅",
      "Happy Feast Combo": "歡樂海鮮組合",
      "Coastal Feast · Pack A": "豪華海鮮組合 · A 組",
      "600 g · Demo price": "600 公克 · 示範價格",
      "Bring the seafood feast home with a generous selection of assorted shrimp, perfect for family dinners and celebrations.": "豐富鮮蝦組合，適合家庭晚餐與歡慶聚會，在家共享海味饗宴。",
      "Ideal for family gatherings, BBQs and hot pot parties.": "適合家庭聚餐、烤肉與火鍋派對。",
      "Happy Mini Combo Shrimp Pack": "歡樂輕享鮮蝦組合",
      "Happy Mini Combo": "歡樂輕享組合",
      "Everyday Mini · Pack B": "輕享海鮮組合 · B 組",
      "300 g · Demo price": "300 公克 · 示範價格",
      "Enjoy a smaller selection of assorted shrimp without committing to a larger pack. Simple, convenient, and delicious.": "份量輕巧，多種鮮蝦一次享用，簡單方便又美味。",
      "Ideal for students, small households and everyday cooking.": "適合學生、小家庭與日常料理。",
      "Add to Cart": "加入購物車",
      "Quantity for Happy Feast Combo": "歡樂海鮮組合數量",
      "Quantity for Happy Mini Combo": "歡樂輕享組合數量",
      "Decrease quantity": "減少數量",
      "Increase quantity": "增加數量",
      "Decrease {item}": "減少「{item}」數量",
      "Increase {item}": "增加「{item}」數量",
      "Shipping & Delivery": "配送資訊",
      "Frozen seafood, delivered with care.": "冷凍海鮮，用心送達。",
      "Our proposed delivery service focuses on convenience, product quality, and reliable frozen transportation for Taiwanese shrimp.": "我們規劃便利的配送服務，重視台灣鮮蝦的品質與可靠冷凍運送。",
      "Delivery Method": "配送方式",
      "Our proposed shipping method is frozen home delivery through Black Cat (T-CAT), helping maintain product quality during transportation.": "目前規劃由黑貓宅急便冷凍配送，協助鮮蝦在運送過程中維持品質。",
      "Shipping Fees": "運費資訊",
      "Orders of NT$3,000 or more: Free shipping": "訂單滿 NT$3,000：免運費",
      "Orders below NT$3,000: NT$160 shipping fee in this checkout demo": "未滿 NT$3,000：本示範結帳運費為 NT$160",
      "Delivery Time": "配送時間",
      "Arrival dates depend on the courier's delivery schedule. Delivery times may vary during public holidays and peak seasons.": "到貨日期依物流配送時程為準，國定假日及旺季期間可能有所變動。",
      "Receiving Your Order": "收貨須知",
      "Please ensure someone is available to receive your package.": "請確認收件時有人可以簽收包裹。",
      "Store your shrimp in the freezer immediately after receiving it.": "收到鮮蝦後，請立即放入冷凍庫保存。",
      "Taiwan shrimp can be stored frozen for up to three months.": "台灣鮮蝦冷凍保存期限最長可達三個月。",
      "Important Notice": "重要提醒",
      "This website is a student e-commerce project. The proposed shipping services are for demonstration purposes only and do not represent confirmed commercial offers.": "本網站為學生電商專題，配送服務僅供示範，不代表已正式提供商業服務。",
      "EST. 2018 · YUNLIN, TAIWAN": "創立於 2018 年 · 台灣雲林",
      "Who We Are": "關於我們",
      "Bringing Taiwan's Coastal Freshness to Your Table.": "將台灣沿海鮮味，送上您的餐桌。",
      "Shrihmp Seafood Co., Ltd. is a Taiwanese seafood brand built around quality, freshness, and responsible aquaculture. Inspired by generations of coastal farming experience, we combine traditional knowledge with modern flash-freezing technology to deliver premium shrimp directly to households.": "Shrihmp 海鮮以品質、新鮮與負責任的養殖為核心。承襲世代沿海養殖經驗，結合傳統知識與現代急速冷凍技術，將優質鮮蝦直接送到家庭。",
      "Company Overview": "公司概況",
      "Get to Know Shrihmp": "認識 Shrihmp",
      "From our roots in Taiwan's coastal communities to our growing online seafood business, we are committed to making quality seafood more accessible.": "從台灣沿海社區出發，拓展線上海鮮服務，致力讓更多人輕鬆享用優質海鮮。",
      "Company Name": "公司名稱",
      "Registered Chinese Name": "中文名稱",
      "Shrihmp Seafood Co., Ltd.": "蝦鮮直送股份有限公司",
      "Year Established": "成立年份",
      "Family Business Origin": "家族事業起源",
      "Headquarters": "總部所在地",
      "Yunlin County, Taiwan": "台灣雲林縣",
      "Industry": "產業類別",
      "Seafood & Aquaculture": "海鮮與水產養殖",
      "Business Model": "營運模式",
      "B2C & B2B E-commerce": "B2C 與 B2B 電子商務",
      "Main Products": "主要產品",
      "Flash-Frozen Shrimp": "急速冷凍鮮蝦",
      "Our Purpose": "品牌理念",
      "Mission & Vision": "使命與願景",
      "Our Mission": "我們的使命",
      "To make high-quality Taiwanese seafood accessible to every household through responsible aquaculture, modern preservation technology, and reliable cold-chain delivery.": "透過負責任的養殖、現代保鮮技術與可靠冷鏈配送，讓每個家庭都能享用優質台灣海鮮。",
      "Our Vision": "我們的願景",
      "To become one of Taiwan's most trusted online seafood brands, recognized for freshness, transparency, and strong relationships with local coastal farming communities.": "成為台灣最值得信賴的線上海鮮品牌之一，以新鮮、透明及與沿海養殖社區的緊密合作深獲肯定。",
      "What We Believe In": "我們的堅持",
      "Our Core Values": "核心價值",
      "Freshness First": "新鮮為先",
      "We prioritize rapid processing and flash-freezing to preserve the natural quality of every harvest.": "優先快速處理並急速冷凍，保留每批漁獲的自然品質。",
      "Responsible Farming": "責任養殖",
      "We work with partner farms that follow monitored water-quality and responsible farming practices.": "與重視水質管理及負責任養殖的合作農場攜手合作。",
      "Quality & Reliability": "品質與可靠",
      "Every order is handled with care, from processing and packaging to final delivery.": "從處理、包裝到送達，每筆訂單都用心照料。",
      "Family Connection": "家的連結",
      "We believe good food brings people together, and every family deserves quality seafood.": "我們相信美食能凝聚家人，也相信每個家庭都值得享用優質海鮮。",
      "Get in Touch": "聯絡我們",
      "Contact Information": "聯絡資訊",
      "Have questions about our products or orders? Our team is here to help.": "對商品或訂單有疑問嗎？歡迎聯絡我們。",
      "Company": "公司",
      "Phone": "電話",
      "Email": "電子郵件",
      "Business Hours": "營業時間",
      "Mon – Fri, 09:00 – 17:00": "週一至週五，09:00–17:00",
      "Office Address": "辦公地址",
      "No. 88, Haifeng Road, Kouhu Township, Yunlin County, Taiwan": "台灣雲林縣口湖鄉海豐路 88 號",
      "Business Type": "營業類型",
      "Online Seafood Retail & Wholesale": "線上海鮮零售與批發",
      "Copy Email Address": "複製電子郵件",
      "Explore Shrimp & Prawn Catalog ↗": "探索鮮蝦與明蝦商品 ↗",
      "Demo Mode": "示範模式",
      "This is just a demo — educational prototype only. No real orders or payments are processed.": "本網站僅供教學示範，不會處理真實訂單或付款。",
      "Shopping Cart → Checkout → Confirmation": "購物車 → 結帳 → 訂單確認",
      "Shrihmp Checkout": "Shrihmp 結帳示範",
      "Review your order and enter delivery details to preview the demo receipt. Please do not enter sensitive personal or real payment information.": "確認訂單並填寫配送資料，即可預覽示範收據。請勿輸入敏感個人資料或真實付款資訊。",
      "Load Sample Demo Order": "載入示範訂單",
      "Clear Cart": "清空購物車",
      "1. Select Your Items": "1. 選擇商品",
      "Adjust quantities using + or −. Demo prices are shown for educational display.": "使用 + 或 − 調整數量。示範價格僅供教學展示。",
      "2. Delivery & Payment Details": "2. 配送與付款資訊",
      "Recipient Name *": "收件人姓名 *",
      "e.g. Demo Customer": "例如：示範顧客",
      "Mobile Phone *": "手機號碼 *",
      "e.g. 0912-345-678": "例如：0912-345-678",
      "Delivery Address *": "配送地址 *",
      "e.g. No. 123, University Rd., Douliu City, Yunlin County": "例如：雲林縣斗六市大學路 123 號",
      "Anytime (09:00 – 18:00)": "不限時段（09:00–18:00）",
      "Morning (09:00 – 13:00)": "上午（09:00–13:00）",
      "Afternoon (14:00 – 18:00)": "下午（14:00–18:00）",
      "Payment Method (Demo)": "付款方式（示範）",
      "Cash on Delivery": "貨到付款",
      "Bank Transfer / ATM": "銀行轉帳／ATM",
      "LINE Pay (Demo)": "LINE Pay（示範）",
      "Notes (Optional)": "備註（選填）",
      "Optional delivery notes…": "配送備註（選填）…",
      "Proceed to Demo Checkout": "前往示範結帳",
      "Order Summary": "訂單摘要",
      "Your order items will appear here.": "您的訂單商品將顯示於此。",
      "Subtotal": "小計",
      "Shipping": "運費",
      "Estimated Total": "預估總額",
      "Frozen Delivery · Careful Packaging": "冷凍配送 · 細心包裝",
      "*This is a demo — no real charge will occur.": "*此為示範，不會收取任何款項。",
      "Proposed free shipping on orders of NT$3,000 or more (NT$160 cold-chain delivery otherwise).": "本示範訂單滿 NT$3,000 免運，未滿則收取 NT$160 冷鏈運費。",
      "Demo receipt — this is just a demo": "示範收據 — 僅供展示",
      "Demo Checkout Successful!": "示範結帳完成！",
      "No real order or payment has been processed. Your simulated order reference is": "此訂單與付款僅供模擬，尚未實際成立。您的示範訂單編號為",
      "Continue Shopping": "繼續購物",
      "Our Proposal — This Is Just a Demo": "我們的提案 — 僅供示範",
      "This checkout page is for educational demonstration only. No actual payments, deliveries, or orders are processed. Demo prices are not real selling prices. Taiwan shrimp market price is subject to change. Product availability and shipping policies are subject to confirmation.": "本結帳頁面僅供教學展示，不會處理實際付款、配送或訂單。示範價格並非實際售價；台灣鮮蝦依時價為準。商品供應情形與配送規範仍須確認。",
      "Unit price": "單價",
      "{price}/kg": "每公斤 {price}",
      "Full details & cooking guide": "商品詳情與料理指南",
      "About & flavor profile": "商品與風味介紹",
      "Origin": "產地",
      "Where it's sourced": "來源說明",
      "Preservation:": "保存方式：",
      "How to cook": "料理方式",
      "Cart storage is unavailable. Please enable browser storage and try again.": "無法使用購物車儲存功能，請啟用瀏覽器儲存空間後再試。",
      "Your saved cart was invalid and has been cleared.": "已清除無效的購物車資料。",
      "That item is not available in the catalog.": "商品目錄中找不到此商品。",
      "{item} added to your cart.": "已將「{item}」加入購物車。",
      "Item removed from your cart.": "已將商品從購物車移除。",
      "Your cart is empty. Browse the catalog or combos to add your favourites.": "購物車目前是空的。前往商品目錄或組合優惠，挑選喜歡的商品。",
      "{price} each": "每件 {price}",
      "Remove": "移除",
      "Quantity for {item}": "{item} 數量",
      "Decrease {item}": "減少 {item} 數量",
      "Increase {item}": "增加 {item} 數量",
      "Free": "免運費",
      "You've unlocked free shipping!": "恭喜您已享有免運！",
      "You're {amount} away from free shipping.": "再消費 {amount} 即可享有免運。",
      "Order reference": "訂單編號",
      "Recipient": "收件人",
      "Delivery address": "配送地址",
      "Delivery note": "配送備註",
      "Payment method": "付款方式",
      "Total": "總計",
      "Please add at least one product before placing your demo order.": "請先加入至少一項商品，再送出示範訂單。",
      "Please enter your name, phone number, and delivery address.": "請填寫姓名、電話號碼與配送地址。",
      "Sample order loaded. Add your delivery details to continue.": "已載入示範訂單，請填寫配送資訊以繼續。",
      "Demo order confirmed. No payment was processed.": "示範訂單已確認，未處理任何付款。",
      "Email address copied.": "已複製電子郵件地址。",
      "Email: {email}": "電子郵件：{email}",
      "Blue Shrimp": "藍蝦",
      "Mild, clean ocean sweetness with a delicate shell and soft, juicy bite.": "鮮甜清爽，蝦殼細緻，口感柔嫩多汁。",
      "A sleek coastal shrimp prized for its delicate shell and tender meat. It offers a mild, clean ocean sweetness with a soft, juicy bite that shines in light steaming or garlic butter sautés.": "沿海常見的優質蝦種，蝦殼細緻、肉質柔嫩。風味清甜，適合清蒸或以蒜香奶油快炒。",
      "3 Months (Flash-Frozen at -35°C)": "急速冷凍保存，冷凍期限 3 個月",
      "Native to the Eastern Pacific coast, prized for its subtle cobalt-blue shell hue and firm, sweet meat.": "原生於東太平洋沿岸，以淡藍色蝦殼、扎實鮮甜的蝦肉聞名。",
      "Sustainably harvested from low-density, clean coastal aquaculture farms in Southern Taiwan and pristine Pacific waters.": "來自台灣南部低密度潔淨沿海養殖場及純淨太平洋海域，採取永續方式取得。",
      "Thaw gently in cold salted water for 10–12 minutes; pat completely dry before cooking.": "以冷鹽水溫和解凍 10–12 分鐘，料理前充分擦乾。",
      "High-Heat Sear: Sauté in olive oil, crushed garlic, and sea salt for 1.5–2 minutes per side until opaque pink.": "大火香煎：以橄欖油、蒜末與海鹽快煎，每面約 1.5–2 分鐘，至蝦肉轉為不透明粉紅色。",
      "Steaming: Steam over ginger and scallions for 3 minutes to preserve its naturally sweet, delicate ocean flavor.": "清蒸：搭配薑片與蔥段蒸約 3 分鐘，保留自然鮮甜。",
      "Rock Shrimp": "岩蝦",
      "Baby lobster-like richness with a firm, bouncy crunch and sweet-savory depth.": "風味濃郁近似小龍蝦，口感扎實彈牙，鮮甜中帶有鹹香。",
      "Named for its rigid, crab-like outer shell that protects dense, succulent meat inside. Often compared to baby lobster, it has a firm, bouncy crunch and a rich, sweet-savory flavor.": "因堅硬如蟹殼的外殼而得名，包覆飽滿多汁的蝦肉。口感扎實彈牙，風味濃厚鮮甜，常被形容為近似小龍蝦。",
      "Deep-water benthic crustacean famous for its rigid, protective outer shell and rich, sweet lobster-like texture.": "深海底棲甲殼類，以堅硬外殼及濃郁、近似龍蝦的鮮甜口感著稱。",
      "Wild-caught from clean sandy ocean beds at depths of 40–100 meters using eco-certified trawl nets.": "以具環保認證的拖網，於水深 40–100 公尺的潔淨沙質海床捕撈。",
      "Split down the back with kitchen shears (butterfly cut) so the firm shell opens cleanly during cooking.": "用廚房剪刀沿背部剪開並展平，烹煮時蝦殼更容易受熱。",
      "Broil or Grill: Brush with melted garlic herb butter and broil shell-side down for 3–4 minutes until lightly charred.": "烤箱炙烤或燒烤：塗上蒜香香草奶油，蝦殼朝下烤 3–4 分鐘至表面微焦。",
      "Avoid overcooking—its dense, lobster-like flesh cooks quickly and stays juicy when pulled just as it turns opaque.": "避免過度烹煮；蝦肉轉為不透明時即可起鍋，才能保持多汁。",
      "Whiteleg Shrimp": "白蝦",
      "Crisp, snappy texture and balanced natural sweetness for stir-fries and hotpots.": "口感清脆彈嫩、自然鮮甜，適合熱炒與火鍋。",
      "A classic kitchen staple known for its thin, easy-to-peel shell and plump body. It delivers a crisp, snappy texture and a balanced, naturally sweet taste suited for stir-fries, boiling, and hotpots.": "常見的家常蝦種，蝦殼薄、容易剝殼，蝦身飽滿。口感爽脆、甜味均衡，適合熱炒、水煮與火鍋。",
      "Renowned worldwide for its translucent shell, crisp bite, and clean, mildly sweet flavor profile.": "以半透明蝦殼、爽脆口感與清甜風味聞名。",
      "Responsibly raised in aerated, recirculating seawater ponds in Yunlin and Pingtung, Taiwan, with zero antibiotics.": "於台灣雲林與屏東的循環海水池養殖，維持水體充氧管理，不使用抗生素。",
      "Stir-Fry: Toss peeled or shell-on shrimp in a smoking-hot wok with garlic, chili, and Shaoxing wine for 2 minutes.": "熱炒：以大火將去殼或帶殼鮮蝦與蒜頭、辣椒及紹興酒快炒約 2 分鐘。",
      "Blanching: Drop into boiling water with ginger slices for 90 seconds, then shock in ice water for cold prawn salads.": "汆燙：與薑片一同放入滾水煮約 90 秒，再以冰水冰鎮，可用於冷蝦沙拉。",
      "Tempura: Score the belly lightly to keep them straight, dust in icy batter, and fry at 180°C for 2 minutes.": "天婦羅：在蝦腹輕劃幾刀避免彎曲，裹上冰涼麵糊，以 180°C 油炸約 2 分鐘。",
      "Tiger Prawn": "草蝦",
      "Hearty, firm bite with bold savory-sweet seafood character ideal for grilling.": "肉質飽滿扎實，鮮味濃郁帶甜，特別適合燒烤。",
      "Recognizable by its bold dark stripes and generous, meaty size. Tiger prawns have a hearty, firm bite and a pronounced, savory-sweet seafood flavor that holds up beautifully on the grill.": "草蝦具有醒目的深色條紋，體型大、肉質厚實。口感飽滿，鮮甜滋味濃郁，燒烤後風味更佳。",
      "Iconic Indo-Pacific black tiger prawn featuring bold dark banding and a meaty, robust texture that holds up to bold marinades.": "印度太平洋常見的黑虎蝦，深色條紋鮮明、肉質厚實，適合搭配濃郁醃料。",
      "Harvested from low-salinity mangrove-integrated coastal ponds in Kaohsiung and Southeast Asia.": "來自高雄及東南亞低鹽度、結合紅樹林生態的沿海養殖池。",
      "Charcoal Grill: Skewer whole prawns, brush with soy, honey, and black pepper, and grill 2.5 minutes per side.": "炭烤：整尾串起，刷上醬油、蜂蜜與黑胡椒，每面烤約 2.5 分鐘。",
      "Salt-Baked: Roast on a bed of coarse sea salt and Sichuan peppercorns in a covered pan for 6 minutes.": "鹽烤：鋪上粗海鹽與花椒，蓋鍋烘烤約 6 分鐘。",
      "Pan-Roast: Leave heads on to release rich umami prawn oil into garlic-butter pasta or risotto.": "香煎：保留蝦頭煎出鮮味蝦油，可搭配蒜香奶油義大利麵或燉飯。",
      "Giant River Prawn": "泰國蝦",
      "Dense, springy tail meat and rich head roe with mellow, buttery umami.": "蝦尾肉質厚實彈嫩，蝦頭膏香濃，帶有溫潤奶油般的鮮味。",
      "A large freshwater prawn famous for its prominent head roe and thick tail meat. Its flesh is dense and springy with a mellow, buttery sweetness and rich umami depth when salt-baked or grilled.": "大型淡水蝦，蝦頭膏豐厚、蝦尾肉厚實。肉質緊實彈嫩，鹽烤或燒烤後帶有溫潤奶香與濃厚鮮味。",
      "Freshwater delicacy prized in Taiwanese cuisine for its oversized head rich in creamy golden roe and firm, springy tail meat.": "台灣料理常見的淡水珍味，以飽滿金黃蝦膏與扎實彈嫩的蝦尾肉聞名。",
      "Cultivated in clean, mineral-rich freshwater ponds in Pingtung, Taiwan, harvested at peak size.": "於台灣屏東潔淨且富含礦物質的淡水池養殖，適時採收。",
      "Taiwanese Pepper Shrimp: Cook whole in a heavy pot with white pepper, black pepper, rice wine, and garlic until dry and aromatic.": "台式胡椒蝦：整尾加入白胡椒、黑胡椒、米酒與蒜頭，以厚鍋乾燒至香氣四溢。",
      "Salt-Grilled: Skewer lengthwise, coat lightly in coarse salt, and grill over medium coals for 4 minutes per side.": "鹽烤：沿身串起，薄裹粗鹽，以中火炭烤每面約 4 分鐘。",
      "Garlic Steamed: Butterfly open, top with minced garlic and soy sauce, and steam for 5 minutes.": "蒜蓉清蒸：剖開蝦身，鋪上蒜末與醬油，蒸約 5 分鐘。",
      "Banana Prawn": "香蕉蝦",
      "Tender, velvety texture with a gentle, refined sweetness for curries & sautés.": "口感細嫩滑順、甜味清雅，適合咖哩與快炒。",
      "A smooth-shelled prawn with a pale, creamy hue. It offers a tender, velvety texture and a gentle, refined sweetness that absorbs marinades, curries, and light pan sauces effortlessly.": "蝦殼光滑、色澤淡雅，肉質細嫩滑順，甜味柔和。容易吸附醃料與醬汁，適合咖哩及清爽醬炒。",
      "Named for its smooth, creamy-yellow shell; celebrated for its ultra-tender texture and delicate, sweet flavor.": "因光滑的乳黃色蝦殼而得名，以細嫩口感與清雅鮮甜著稱。",
      "Sustainably wild-caught in tropical shallow coastal waters and estuaries of the Indo-West Pacific.": "以永續方式於印度西太平洋的熱帶淺海沿岸與河口捕撈。",
      "Quick Poach: Simmer gently in coconut milk, lemongrass, and lime leaf for 3 minutes for an aromatic curry.": "快速水煮：以椰奶、香茅與檸檬葉小火煮約 3 分鐘，製成香氣十足的咖哩。",
      "Butter Garlic Pan-Fry: Sear quickly in foaming unsalted butter and lemon zest for 90 seconds per side.": "奶油蒜香煎：以起泡的無鹽奶油與檸檬皮屑快煎，每面約 90 秒。",
      "Spring Rolls: Poach briefly, slice lengthwise, and wrap with fresh herbs and rice noodles.": "春捲：快速汆燙後縱切，搭配新鮮香草與米線包入春捲。",
      "Shrihmp Seafood | Demo Checkout": "Shrihmp 海鮮｜結帳示範",
      "Assorted Seafood Combos": "綜合海鮮組合",
      "Happy Feast Combo (600 g)": "歡樂海鮮組合 | 600 g",
      "Happy Mini Combo (300 g)": "輕享海鮮組合 | 300 g",
      "Fresh-Frozen Shrimp & Prawns (Sold by Kg)": "冷凍鮮蝦單品（以公斤計）",
      "Delivery & Payment Details": "收件資訊",
      "Mobile Phone": "聯絡電話",
      "Delivery Address": "收件地址",
      "Luxury Seafood Combo · Pack A": "豪華海鮮組合 · Pack A",
      "Easy Seafood Combo · Pack B": "輕享海鮮組合 · Pack B",
      "Demo price": "示範價格",
      "Return to Checkout": "返回示範頁面",
      "Our Proposal — This Is Just a Demo": "我們的提案 / Our Proposal — This Is Just a Demo",
      "Demo prices (not real selling prices).": "示範價格（非真實售價）。",
      "Taiwan shrimp: Market price.": "台灣鮮蝦：依時價為準。",
      "Demo Customer": "示範顧客",
      "Simulated order": "非真實訂單",
      "Legacy checkout free-shipping label": "免運",
      "Legacy checkout free-shipping threshold reached": "已達免運門檻！",
      "Pepper Shrimp": "胡椒蝦"
    }
  };

  let language = "en";

  function translate(key, values = {}) {
    const fallback = english[key] || key;
    let message = language === "zh-TW" ? translations["zh-TW"][key] || fallback : fallback;
    return message.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
    );
  }

  function translateDocument() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = translate(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.setAttribute("alt", translate(element.dataset.i18nAlt));
    });
    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      element.setAttribute("content", translate(element.dataset.i18nContent));
    });
  }

  function setLanguage(nextLanguage, persist = true, announce = true) {
    language = nextLanguage === "zh-TW" ? "zh-TW" : "en";
    document.documentElement.lang = language === "zh-TW" ? "zh-Hant-TW" : "en";
    translateDocument();
    document.querySelectorAll("[data-language-select]").forEach((select) => {
      select.value = language;
    });

    if (persist) {
      try {
        window.localStorage.setItem(LANGUAGE_KEY, language);
      } catch (error) {
        console.error("Shrihmp language preference could not be saved:", error);
      }
    }

    if (announce) {
      window.dispatchEvent(new CustomEvent("shrihmp:languagechange", {
        detail: { language }
      }));
    }
  }

  let savedLanguage = "en";
  try {
    savedLanguage = window.localStorage.getItem(LANGUAGE_KEY) || "en";
  } catch (error) {
    console.error("Shrihmp language preference could not be read:", error);
  }

  document.querySelectorAll("[data-language-select]").forEach((select) => {
    select.addEventListener("change", () => setLanguage(select.value));
  });

  window.ShrihmpI18n = Object.freeze({
    get language() {
      return language;
    },
    t: translate,
    setLanguage
  });

  setLanguage(savedLanguage, false, false);
})();
