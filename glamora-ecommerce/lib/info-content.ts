export type InfoSlug =
  | "about"
  | "contact"
  | "faq"
  | "shipping"
  | "returns"
  | "size-guide"
  | "gift-cards"
  | "privacy"
  | "terms"
  | "cookies"

type Bilingual = { en: string; ar: string }

export interface InfoSection {
  heading: Bilingual
  paragraphs: Bilingual[]
  bullets?: Bilingual[]
}

export interface InfoDoc {
  title: Bilingual
  intro: Bilingual
  sections: InfoSection[]
}

export const infoDocs: Record<InfoSlug, InfoDoc> = {
  about: {
    title: { en: "About Glamora", ar: "عن جلوورا" },
    intro: {
      en: "Glamora is a small online store for makeup, fashion and electronics, built around one idea: good products, presented honestly, delivered fast.",
      ar: "جلوورا متجر صغير للمكياج والأزياء والإلكترونيات، قايم على فكرة واحدة: منتجات كويسة، معروضة بصدق، وتوصل بسرعة.",
    },
    sections: [
      {
        heading: { en: "What we sell", ar: "بنبيع إيه" },
        paragraphs: [
          {
            en: "Three departments, each with a tight edit rather than an endless catalog: makeup and beauty, fashion and clothing, and electronics. Every product is photographed, priced and described the same way, so you can compare without guessing.",
            ar: "ثلاثة أقسام، كل واحد فيها مجموعة مختارة مش كتالوج ما لوش آخر: مكياج وجمال، أزياء وملابس، وإلكترونيات. كل منتج مصوّر ومتسعّر ومتوصّف بنفس الطريقة، عشان تقدري تقارني من غير تخمين.",
          },
        ],
      },
      {
        heading: { en: "How we ship", ar: "بنشحن إزاي" },
        paragraphs: [
          {
            en: "Standard delivery takes 3 to 5 working days and is free on orders over $50. Express delivery takes 1 to 2 working days for $12. Cash on delivery is available at checkout.",
            ar: "الشحن القياسي من ٣ لـ ٥ أيام عمل ومجاني للطلبات فوق ٥٠ دولار. الشحن السريع من يوم لـ يومين بـ ١٢ دولار. والدفع عند الاستلام متاح.",
          },
        ],
      },
      {
        heading: { en: "A note on this storefront", ar: "ملاحظة عن المتجر ده" },
        paragraphs: [
          {
            en: "This storefront is a portfolio project. Orders are recorded in your browser and no payment is taken. See the shipping and returns pages for how a real order would be handled.",
            ar: "المتجر ده مشروع بورتفوليو. الأوردرات بتتسجل في المتصفح بس ومفيش أي فلوس بتتخصم. صفحة الشحن والإرجاع فيها تفاصيل الأوردر الحقيقي.",
          },
        ],
      },
    ],
  },

  contact: {
    title: { en: "Contact us", ar: "اتصلي بنا" },
    intro: {
      en: "Questions about an order, a product or a return? Reach us on any of these and we usually reply the same day.",
      ar: "عندك سؤال عن أوردر أو منتج أو إرجاع؟ كلمينا على أي وسيلة من دول، وبنرد عادةً في نفس اليوم.",
    },
    sections: [
      {
        heading: { en: "Customer support", ar: "خدمة العملاء" },
        paragraphs: [
          { en: "Email: support@glamora.com", ar: "الإيميل: support@glamora.com" },
          { en: "Phone: +1 (555) 123-4567, Sunday to Thursday, 10:00 to 18:00.", ar: "التليفون: ‎+1 (555) 123-4567، من الأحد للخميس، من ١٠ الصبح لـ ٦ المغرب." },
        ],
      },
      {
        heading: { en: "Studio address", ar: "عنوان الاستوديو" },
        paragraphs: [{ en: "Glamora, 10001 New York, NY, United States.", ar: "جلوورا، ١٠٠٠١ نيويورك، الولايات المتحدة." }],
      },
      {
        heading: { en: "Order questions", ar: "أسئلة عن الأوردر" },
        paragraphs: [
          {
            en: "Have your order number ready (it starts with GLM) and we can check the status straight away. You can also look it up yourself on the track order page.",
            ar: "خلي رقم الأوردر معاك (بيبدأ بـ GLM) ونقدر نشوف حالته على طول. وتقدري كمان تتابعيه بنفسك من صفحة تتبع الطلب.",
          },
        ],
      },
    ],
  },

  faq: {
    title: { en: "Frequently asked questions", ar: "الأسئلة الشائعة" },
    intro: {
      en: "The short answers to what people ask most. If yours is not here, the contact page reaches a person.",
      ar: "أقصر إجابات على أكتر حاجات بتتسأل. لو سؤالك مش هنا، صفحة الاتصال بتوصل لحد حقيقي.",
    },
    sections: [
      {
        heading: { en: "How long does delivery take?", ar: "الشحن بياخد قد إيه؟" },
        paragraphs: [
          {
            en: "Standard is 3 to 5 working days and free over $50. Express is 1 to 2 working days for $12. Orders placed before 14:00 ship the same day.",
            ar: "القياسي من ٣ لـ ٥ أيام عمل ومجاني فوق ٥٠ دولار. السريع من يوم لـ يومين بـ ١٢ دولار. الأوردرات اللي قبل ٢ الظهر بتتشحن في نفس اليوم.",
          },
        ],
      },
      {
        heading: { en: "Can I pay cash on delivery?", ar: "أقدر أدفع عند الاستلام؟" },
        paragraphs: [
          {
            en: "Yes. Choose cash on delivery at checkout and pay the courier when the parcel arrives.",
            ar: "أيوه. اختاري الدفع عند الاستلام في الشيك أوت وادفعي للمندوب لما الشنطة توصل.",
          },
        ],
      },
      {
        heading: { en: "Can I change or cancel an order?", ar: "أقدر أعدل أو ألغي الأوردر؟" },
        paragraphs: [
          {
            en: "Before it ships, yes. Contact us with the order number and we will change the address or cancel it. Once it is with the courier, use the returns process instead.",
            ar: "قبل ما يتشحن، أيوه. كلمينا برقم الأوردر ونغير العنوان أو نلغيه. بعد ما يبقى مع المندوب، استخدمي خطوات الإرجاع.",
          },
        ],
      },
      {
        heading: { en: "Are the products authentic?", ar: "المنتجات أصلية؟" },
        paragraphs: [
          {
            en: "Every item is sourced from the brand or an authorised distributor, and cosmetics carry a batch code and expiry on the box.",
            ar: "كل منتج بييجي من البراند نفسه أو موزع معتمد، ومستحضرات التجميل عليها رقم تشغيلة وتاريخ صلاحية على العلبة.",
          },
        ],
      },
    ],
  },

  shipping: {
    title: { en: "Shipping information", ar: "معلومات الشحن" },
    intro: {
      en: "Two speeds, one flat price each, and free standard delivery once your order passes $50.",
      ar: "سرعتين، سعر ثابت لكل واحدة، وشحن قياسي مجاني لما الأوردر يعدي ٥٠ دولار.",
    },
    sections: [
      {
        heading: { en: "Options and prices", ar: "الاختيارات والأسعار" },
        paragraphs: [],
        bullets: [
          { en: "Standard: 3 to 5 working days, free over $50, otherwise $6.", ar: "قياسي: من ٣ لـ ٥ أيام عمل، مجاني فوق ٥٠ دولار، وغير كده ٦ دولار." },
          { en: "Express: 1 to 2 working days, $12.", ar: "سريع: من يوم لـ يومين، ١٢ دولار." },
          { en: "Cash on delivery is available for both.", ar: "الدفع عند الاستلام متاح للاتنين." },
        ],
      },
      {
        heading: { en: "Where we deliver", ar: "بنوصل فين" },
        paragraphs: [
          {
            en: "We deliver across the United States and to Egypt. Delivery times start from the moment the parcel is handed to the courier, not from when the order is placed.",
            ar: "بنوصل في كل أمريكا ومصر. مدة التوصيل بتبدأ من ساعة تسليم الشنطة للمندوب، مش من وقت عمل الأوردر.",
          },
        ],
      },
      {
        heading: { en: "Tracking", ar: "التتبع" },
        paragraphs: [
          {
            en: "You get a tracking number by email once the parcel ships. You can also check any order from this browser on the track order page using its GLM number.",
            ar: "بيوصلك رقم تتبع على الإيميل أول ما الشنطة تتشحن. وتقدري كمان تشوفي أي أوردر اتعمل من المتصفح ده من صفحة تتبع الطلب برقم GLM.",
          },
        ],
      },
    ],
  },

  returns: {
    title: { en: "Returns and refunds", ar: "الإرجاع والاسترداد" },
    intro: {
      en: "Thirty days to change your mind on anything unopened, and a replacement if something arrives damaged.",
      ar: "٣٠ يوم ترجعي فيهم أي حاجة مقفولة، وبديل لو حاجة وصلت بايظة.",
    },
    sections: [
      {
        heading: { en: "The 30-day window", ar: "٣٠ يوم" },
        paragraphs: [
          {
            en: "You can return any item within 30 days of delivery as long as it is unused and in its original packaging. Refunds go back to the original payment method within 5 working days of us receiving the parcel.",
            ar: "تقدري ترجعي أي منتج في خلال ٣٠ يوم من الاستلام بشرط يكون مش مستعمل وفي علبته الأصلية. الفلوس بترجع على نفس وسيلة الدفع في خلال ٥ أيام عمل من استلامنا الشنطة.",
          },
        ],
      },
      {
        heading: { en: "What cannot be returned", ar: "اللي مينفعش يترجع" },
        paragraphs: [],
        bullets: [
          { en: "Opened cosmetics and skincare, for hygiene reasons.", ar: "مستحضرات التجميل والعناية المفتوحة، لأسباب صحية." },
          { en: "Underwear and swimwear.", ar: "الملابس الداخلية والمايوهات." },
          { en: "Items marked final sale.", ar: "المنتجات المكتوب عليها غير قابلة للإرجاع." },
        ],
      },
      {
        heading: { en: "Damaged or wrong item", ar: "حاجة بايظة أو غلط" },
        paragraphs: [
          {
            en: "Send us a photo within 48 hours of delivery and we ship a replacement at our cost, no return needed for small items.",
            ar: "ابعتي لنا صورة في خلال ٤٨ ساعة من الاستلام ونبعت بديل على حسابنا، ومن غير ما ترجعي الحاجة لو صغيرة.",
          },
        ],
      },
    ],
  },

  "size-guide": {
    title: { en: "Size guide", ar: "دليل المقاسات" },
    intro: {
      en: "Clothing runs true to size. Measure yourself once, compare with the table, and pick the size you already wear.",
      ar: "المقاسات مظبوطة. قيسي نفسك مرة، قارني بالجدول، واختاري المقاس اللي بتلبسيه عادةً.",
    },
    sections: [
      {
        heading: { en: "Clothing sizes", ar: "مقاسات الملابس" },
        paragraphs: [],
        bullets: [
          { en: "XS: chest 80-84 cm, waist 62-66 cm", ar: "XS: صدر ٨٠-٨٤ سم، وسط ٦٢-٦٦ سم" },
          { en: "S: chest 85-89 cm, waist 67-71 cm", ar: "S: صدر ٨٥-٨٩ سم، وسط ٦٧-٧١ سم" },
          { en: "M: chest 90-94 cm, waist 72-76 cm", ar: "M: صدر ٩٠-٩٤ سم، وسط ٧٢-٧٦ سم" },
          { en: "L: chest 95-100 cm, waist 77-82 cm", ar: "L: صدر ٩٥-١٠٠ سم، وسط ٧٧-٨٢ سم" },
          { en: "XL: chest 101-107 cm, waist 83-89 cm", ar: "XL: صدر ١٠١-١٠٧ سم، وسط ٨٣-٨٩ سم" },
        ],
      },
      {
        heading: { en: "How to measure", ar: "إزاي تقيسي" },
        paragraphs: [
          {
            en: "Chest: around the fullest part, tape flat and level. Waist: at the narrowest point, without pulling in. If you are between two sizes, take the larger one for outerwear and the smaller one for knitwear.",
            ar: "الصدر: حوالين أوسع نقطة، والشريط مفرود ومستوي. الوسط: عند أضيق نقطة، من غير ما تشدي. لو بين مقاسين، خدي الأكبر في الجاكيت والأصغر في التريكو.",
          },
        ],
      },
      {
        heading: { en: "Shoes", ar: "الأحذية" },
        paragraphs: [
          {
            en: "Shoes use EU sizing. A EU 38 is a US 7.5, a EU 39 is a US 8, and each size up adds about 6 mm in length.",
            ar: "الأحذية بمقاسات أوروبية. ٣٨ أوروبي = ٧.٥ أمريكي، و٣٩ أوروبي = ٨ أمريكي، وكل مقاس أكبر بيزود حوالي ٦ مم في الطول.",
          },
        ],
      },
    ],
  },

  "gift-cards": {
    title: { en: "Gift cards", ar: "بطاقات الهدايا" },
    intro: {
      en: "A Glamora gift card is a code worth a set amount, spendable on anything in the store.",
      ar: "بطاقة هدايا جلوورا كود بقيمة محددة، ينفع على أي حاجة في المتجر.",
    },
    sections: [
      {
        heading: { en: "Values", ar: "القيم" },
        paragraphs: [],
        bullets: [
          { en: "$25, $50, $100 or $200.", ar: "٢٥ أو ٥٠ أو ١٠٠ أو ٢٠٠ دولار." },
          { en: "Delivered by email, valid for 12 months.", ar: "بتوصل على الإيميل، وصالحة ١٢ شهر." },
          { en: "Can be combined with a discount code.", ar: "ينفع تتجمع مع كود خصم." },
        ],
      },
      {
        heading: { en: "How to order one", ar: "إزاي تطلبيها" },
        paragraphs: [
          {
            en: "Message us on the contact page with the value, the recipient's name and the email to send it to, and we reply with a code and a payment link.",
            ar: "كلمينا من صفحة الاتصال بالقيمة واسم اللي هياخدها والإيميل اللي تتبعت عليه، ونرد عليك بكود ولينك دفع.",
          },
        ],
      },
      {
        heading: { en: "Using a card", ar: "استخدام البطاقة" },
        paragraphs: [
          {
            en: "Enter the code at checkout. Any unused balance stays on the code for the next order.",
            ar: "دخلي الكود في الشيك أوت. أي رصيد متبقي بيفضل على الكود للأوردر اللي بعده.",
          },
        ],
      },
    ],
  },

  privacy: {
    title: { en: "Privacy policy", ar: "سياسة الخصوصية" },
    intro: {
      en: "What we collect, why, and how to have it removed. Short version: only what an order needs, and nothing sold on.",
      ar: "بنجمع إيه وليه وإزاي تشيليه. باختصار: اللي الأوردر محتاجه بس، ومفيش بيعه لأي حد.",
    },
    sections: [
      {
        heading: { en: "What we collect", ar: "بنجمع إيه" },
        paragraphs: [],
        bullets: [
          { en: "Order details: name, email, phone, delivery address and what you bought.", ar: "بيانات الأوردر: الاسم، الإيميل، التليفون، عنوان التوصيل، واللي اشتريتيه." },
          { en: "Cart and wishlist contents, stored in your own browser.", ar: "محتويات السلة والمفضلة، ومخزنة في المتصفح بتاعك." },
          { en: "Basic usage data such as pages visited, if analytics is enabled.", ar: "بيانات استخدام أساسية زي الصفحات اللي اتزارت، لو التحليلات مفعّلة." },
        ],
      },
      {
        heading: { en: "What we never do", ar: "اللي عمرنا ما بنعمله" },
        paragraphs: [
          {
            en: "We do not sell or rent your data, and we do not store card numbers. Card details go straight to the payment provider and are never written to our systems.",
            ar: "مش بنبيع أو نأجر بياناتك، ومش بنخزن أرقام الكروت. بيانات الكارت بتروح مباشرة لمزود الدفع وعمرها ما بتتسجل عندنا.",
          },
        ],
      },
      {
        heading: { en: "Your choices", ar: "اختياراتك" },
        paragraphs: [
          {
            en: "You can ask for a copy of your data or for it to be deleted by emailing support@glamora.com. We answer within 30 days. Clearing your browser storage removes the cart, wishlist and orders held locally.",
            ar: "تقدري تطلبي نسخة من بياناتك أو تمسحيها بإيميل على support@glamora.com، وبنرد في خلال ٣٠ يوم. ومسح بيانات المتصفح بيشيل السلة والمفضلة والأوردرات المحفوظة عندك.",
          },
        ],
      },
    ],
  },

  terms: {
    title: { en: "Terms of service", ar: "شروط الخدمة" },
    intro: {
      en: "The rules for shopping with us. Placing an order means you accept them.",
      ar: "القواعد اللي بتحكم الشراء مننا. عمل الأوردر معناه إنك موافقة عليها.",
    },
    sections: [
      {
        heading: { en: "Orders and prices", ar: "الأوردرات والأسعار" },
        paragraphs: [
          {
            en: "Prices are shown in US dollars and include applicable taxes unless stated otherwise. An order is accepted when we send the confirmation email. If an item turns out to be mispriced or out of stock, we cancel that line and refund it in full.",
            ar: "الأسعار بالدولار الأمريكي وبتحتوي على الضرايب المطبقة إلا لو مكتوب غير كده. الأوردر بيتقبل لما نبعت إيميل التأكيد. لو منتج طلع سعره غلط أو خلص من المخزن، بنلغي السطر ده ونرجع فلوسه كاملة.",
          },
        ],
      },
      {
        heading: { en: "Your account", ar: "حسابك" },
        paragraphs: [
          {
            en: "You are responsible for keeping your password private and for activity on your account. Tell us straight away if you think someone else has used it.",
            ar: "إنتي مسؤولة عن سرية الباسورد وعن أي نشاط على حسابك. قوليلنا على طول لو حسيتي إن حد تاني استخدمه.",
          },
        ],
      },
      {
        heading: { en: "Use of the site", ar: "استخدام الموقع" },
        paragraphs: [
          {
            en: "The site, its photos and its text belong to Glamora and may not be copied for commercial use. We may update these terms; the version on this page is the one that applies.",
            ar: "الموقع وصوره ونصوصه ملك جلوورا ومينفعش تتنسخ لاستخدام تجاري. ممكن نحدّث الشروط، والنسخة اللي على الصفحة دي هي اللي بتنطبق.",
          },
        ],
      },
    ],
  },

  cookies: {
    title: { en: "Cookie policy", ar: "سياسة الكوكيز" },
    intro: {
      en: "This store keeps a few things in your browser so the cart, the language and the theme survive a page reload.",
      ar: "المتجر بيحفظ حاجات قليلة في المتصفح عشان السلة واللغة والثيم يفضلوا زي ما هما بعد إعادة التحميل.",
    },
    sections: [
      {
        heading: { en: "What is stored", ar: "بيتخزن إيه" },
        paragraphs: [],
        bullets: [
          { en: "glamora-store-v1: cart, wishlist and orders.", ar: "glamora-store-v1: السلة والمفضلة والأوردرات." },
          { en: "glamora-locale: your chosen language.", ar: "glamora-locale: اللغة اللي اخترتيها." },
          { en: "theme: dark or light mode.", ar: "theme: الوضع الغامق أو الفاتح." },
        ],
      },
      {
        heading: { en: "What we do not use", ar: "اللي مش بنستخدمه" },
        paragraphs: [
          {
            en: "No advertising or cross-site tracking cookies. If analytics is switched on it is privacy-friendly and does not follow you to other sites.",
            ar: "مفيش كوكيز إعلانات أو تتبع بين المواقع. ولو التحليلات مفعّلة فهي محترمة للخصوصية ومش بتتبعك لمواقع تانية.",
          },
        ],
      },
      {
        heading: { en: "Clearing them", ar: "مسحها" },
        paragraphs: [
          {
            en: "Clearing site data in your browser removes all three. You will be signed out of nothing, because there is no account system here, but the cart and order history will be empty afterwards.",
            ar: "مسح بيانات الموقع من المتصفح بيشيل التلاتة. مش هتتطلعي من أي حساب لأن مفيش نظام حسابات هنا، بس السلة وسجل الأوردرات هيبقوا فاضيين بعدها.",
          },
        ],
      },
    ],
  },
}
