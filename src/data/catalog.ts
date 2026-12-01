export type Category = "sport" | "touring" | "daily" | "suv";

export type SizeOption = {
  id: string;
  label: string;
  load: number;
  speed: string;
  xl: boolean;
  price: number;
  fuel: "A" | "B" | "C" | "D" | "E";
  wet: "A" | "B" | "C";
  noise: number;
  availability: "موجود" | "محدود";
};

export type Product = {
  slug: string;
  brand: string;
  brandEn: string;
  name: string;
  nameEn: string;
  category: Category;
  season: "تابستانه" | "چهارفصل";
  origin: string;
  pattern: string;
  summary: string;
  description: string;
  fitment: string[];
  notes: string[];
  sizes: SizeOption[];
  featured?: boolean;
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "sport", label: "اسپرت" },
  { id: "touring", label: "سفر و راحتی" },
  { id: "daily", label: "سواری روزمره" },
  { id: "suv", label: "شاسی‌بلند" },
];

export const categoryLabel: Record<Category, string> = {
  sport: "اسپرت",
  touring: "سفر و راحتی",
  daily: "سواری روزمره",
  suv: "شاسی‌بلند",
};

const speedText: Record<string, string> = {
  H: "۲۱۰",
  V: "۲۴۰",
  W: "۲۷۰",
  Y: "۳۰۰",
};

const loadKg: Record<number, number> = {
  86: 530,
  88: 560,
  91: 615,
  93: 650,
  94: 670,
  96: 710,
  97: 730,
  98: 750,
  100: 800,
  101: 825,
};

export function speedLimit(code: string) {
  return speedText[code] ?? "—";
}

export function loadLimit(index: number) {
  return loadKg[index] ?? 0;
}

export function fromPrice(product: Product) {
  return Math.min(...product.sizes.map((size) => size.price));
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function relatedProducts(product: Product) {
  return products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);
}

export const products: Product[] = [
  {
    slug: "michelin-pilot-sport-5",
    brand: "میشلن",
    brandEn: "Michelin",
    name: "پایلوت اسپرت ۵",
    nameEn: "Pilot Sport 5",
    category: "sport",
    season: "تابستانه",
    origin: "اروپا",
    pattern: "نامتقارن",
    featured: true,
    summary: "گل عملکردی میشلن برای سدان‌های اسپرت؛ ترمز کوتاه روی خیس و پایداری در پیچ.",
    description:
      "پایلوت اسپرت ۵ نسل جاری خانواده پایلوت اسپرت است و برای رانندگی سریع در هوای گرم ساخته شده. آج نامتقارن، شانه نسبتاً سفت و ترکیب به‌روز لاستیک، چسبندگی عرضی و توقف روی سطح خیس را با هم نگه می‌دارد. در برادران این گل فقط وقتی پیشنهاد می‌شود که شاخص بار و سرعت با برگه خودرو بخواند.",
    fitment: ["ب‌ام‌و سری ۳", "مرسدس بنز کلاس C", "آئودی A4", "فولکس‌واگن گلف GTI"],
    notes: [
      "سایز ۲۲۵/۴۵ZR17 با شاخص ۹۴Y و نشان XL در کاتالوگ اروپایی، برچسب مصرف C، چسبندگی خیس A و نویز ۷۲ دسی‌بل دارد.",
      "عبارت Outside باید به سمت بیرون خودرو باشد.",
      "چهار حلقه هم‌گل نصب می‌شود.",
    ],
    sizes: [
      { id: "225-45-17", label: "225/45 ZR17", load: 94, speed: "Y", xl: true, price: 36500000, fuel: "C", wet: "A", noise: 72, availability: "موجود" },
      { id: "245-40-18", label: "245/40 ZR18", load: 97, speed: "Y", xl: true, price: 44200000, fuel: "C", wet: "A", noise: 71, availability: "موجود" },
      { id: "255-35-19", label: "255/35 ZR19", load: 96, speed: "Y", xl: true, price: 51800000, fuel: "C", wet: "A", noise: 72, availability: "محدود" },
    ],
  },
  {
    slug: "michelin-primacy-4-plus",
    brand: "میشلن",
    brandEn: "Michelin",
    name: "پرایماسی ۴ پلاس",
    nameEn: "Primacy 4+",
    category: "touring",
    season: "تابستانه",
    origin: "اروپا",
    pattern: "نامتقارن",
    summary: "انتخاب سفر و شهر برای کسی که دوام آج و کابین آرام را می‌خواهد.",
    description:
      "پرایماسی ۴ پلاس گل راحتی میشلن است؛ برای مسافت بالا، صدای غلتش کنترل‌شده و ترمز مطمئن وقتی آج به نیمه عمر رسیده. مناسب سدان‌های خانوادگی که بیشتر در اتوبان و شهر حرکت می‌کنند و شتاب پیچ اولویت اول‌شان نیست.",
    fitment: ["تویوتا کمری", "هوندا آکورد", "هیوندای سوناتا", "کیا اپتیما"],
    notes: [
      "سایش یکنواخت وقتی باد هر ماه تنظیم شود بهتر می‌ماند.",
      "برای محور جلو و عقب از یک گل استفاده کنید.",
    ],
    sizes: [
      { id: "205-55-16", label: "205/55 R16", load: 91, speed: "V", xl: false, price: 24800000, fuel: "C", wet: "A", noise: 68, availability: "موجود" },
      { id: "215-55-17", label: "215/55 R17", load: 94, speed: "V", xl: false, price: 29600000, fuel: "C", wet: "A", noise: 69, availability: "موجود" },
    ],
  },
  {
    slug: "continental-premiumcontact-7",
    brand: "کانتیننتال",
    brandEn: "Continental",
    name: "پرمیوم‌کانتکت ۷",
    nameEn: "PremiumContact 7",
    category: "touring",
    season: "تابستانه",
    origin: "اروپا",
    pattern: "نامتقارن",
    featured: true,
    summary: "تعادل اروپایی بین راحتی، عمر و توقف روی خیس برای رینگ ۱۶ و ۱۷.",
    description:
      "پرمیوم‌کانتکت ۷ گل تورینگ کانتیننتال است و برای خودروهایی ساخته شده که هم مسیر روزانه دارند و هم سفر جاده‌ای. شیارهای آب‌رو و ترکیب سیلیسی، چسبندگی خیس را در سطح بالای برچسب اروپایی نگه می‌دارد و سواری را خشک نمی‌کند.",
    fitment: ["پژو ۵۰۸", "رنو تلیسمان", "مزدا ۳", "هیوندای النترا"],
    notes: [
      "تاریخ تولید روی دیواره، پیش از نصب خوانده می‌شود.",
      "سایز فابریک حک‌شده روی ستون در، بر پیشنهاد ویترین مقدم است.",
    ],
    sizes: [
      { id: "205-55-16", label: "205/55 R16", load: 91, speed: "V", xl: false, price: 26400000, fuel: "B", wet: "A", noise: 70, availability: "موجود" },
      { id: "225-45-17", label: "225/45 R17", load: 94, speed: "Y", xl: false, price: 33900000, fuel: "C", wet: "A", noise: 71, availability: "موجود" },
    ],
  },
  {
    slug: "pirelli-p-zero-pz4",
    brand: "پیرلی",
    brandEn: "Pirelli",
    name: "پی زیرو",
    nameEn: "P Zero PZ4",
    category: "sport",
    season: "تابستانه",
    origin: "ایتالیا",
    pattern: "نامتقارن",
    featured: true,
    summary: "گل فابریک بسیاری از خودروهای عملکردی؛ فرمان تیز و سطح تماس گسترده.",
    description:
      "پی زیرو PZ4 همان گل آشنای تجهیزات اصلی خودروهای اسپرت اروپایی است. سطح تماس پهن، واکنش سریع فرمان و پایداری در سرعت بالا ویژگی این خانواده است. برای استفاده شهری آرام، گل‌های تورینگ همین کاتالوگ سواری نرم‌تری دارند؛ پی زیرو وقتی معنا دارد که خودرو و سبک رانندگی با آن بخواند.",
    fitment: ["ب‌ام‌و M اسپرت", "آلفارومئو جولیا", "پورشه ماکان", "مرسدس AMG خط"],
    notes: [
      "رینگ و آفست فابریک را عوض نکنید مگر با تأیید فنی.",
      "موجودی سایز ۱۹ محدود است و پیش از مراجعه تلفنی چک می‌شود.",
    ],
    sizes: [
      { id: "245-40-18", label: "245/40 ZR18", load: 97, speed: "Y", xl: false, price: 47500000, fuel: "C", wet: "A", noise: 71, availability: "موجود" },
      { id: "245-35-19", label: "245/35 ZR19", load: 93, speed: "Y", xl: true, price: 54200000, fuel: "D", wet: "A", noise: 72, availability: "محدود" },
    ],
  },
  {
    slug: "bridgestone-turanza-6",
    brand: "بریجستون",
    brandEn: "Bridgestone",
    name: "تورانزا ۶",
    nameEn: "Turanza 6",
    category: "touring",
    season: "تابستانه",
    origin: "ژاپن / اروپا",
    pattern: "نامتقارن",
    summary: "گل تورینگ بریجستون با تأکید بر توقف در باران و دوام مسافت.",
    description:
      "تورانزا ۶ برای راننده‌ای است که خودروی روزمره یا سدان میان‌رده دارد و در باران به مسافت ترمز اهمیت می‌دهد. ساختار تورانزا صدای غلتش را پایین نگه می‌دارد و برای مسیرهای ترکیبی شهر و جاده تنظیم شده است.",
    fitment: ["تویوتا کرولا", "کیا K5", "هیوندای سوناتا", "نیسان تیانا"],
    notes: ["شاخص V برای استفاده مجاز بزرگراه این کلاس کافی است.", "باد توصیه‌شده سازنده خودرو روی پلاک در ملاک است."],
    sizes: [
      { id: "205-55-16", label: "205/55 R16", load: 91, speed: "V", xl: false, price: 22700000, fuel: "B", wet: "A", noise: 69, availability: "موجود" },
      { id: "225-45-17", label: "225/45 R17", load: 94, speed: "Y", xl: false, price: 30400000, fuel: "C", wet: "A", noise: 70, availability: "موجود" },
    ],
  },
  {
    slug: "goodyear-eagle-f1-asymmetric-6",
    brand: "گودیر",
    brandEn: "Goodyear",
    name: "ایگل اف۱ اسیمتریک ۶",
    nameEn: "Eagle F1 Asymmetric 6",
    category: "sport",
    season: "تابستانه",
    origin: "اروپا",
    pattern: "نامتقارن",
    summary: "عملکرد خشک و خیس در یک گل نامتقارن، برای رینگ ۱۷ و ۱۸.",
    description:
      "ایگل اف۱ اسیمتریک ۶ گل اسپرت گودیر برای خودروهایی است که از کارخانه با لاستیک عملکردی تحویل شده‌اند. ترمز روی خیس و پایداری در تعویض خط، نقطه قوت این نسل است. سواری‌اش از گل‌های تورینگ سفت‌تر است و این را پیش از انتخاب می‌گوییم.",
    fitment: ["فولکس‌واگن گلف GTI", "آئودی A3", "ب‌ام‌و سری ۱", "مینی کلابمن جان کوپر"],
    notes: ["نصب جهت‌دار نیست؛ نشان بیرون آج باید رعایت شود.", "پس از نصب، بالانس چرخ در شعبه انجام می‌شود."],
    sizes: [
      { id: "225-45-17", label: "225/45 R17", load: 94, speed: "Y", xl: false, price: 31200000, fuel: "C", wet: "A", noise: 71, availability: "موجود" },
      { id: "245-40-18", label: "245/40 R18", load: 97, speed: "Y", xl: false, price: 39800000, fuel: "C", wet: "A", noise: 72, availability: "موجود" },
    ],
  },
  {
    slug: "hankook-ventus-s1-evo3",
    brand: "هانکوک",
    brandEn: "Hankook",
    name: "ونتوس S1 اوو ۳",
    nameEn: "Ventus S1 evo3",
    category: "sport",
    season: "تابستانه",
    origin: "کره جنوبی",
    pattern: "نامتقارن",
    summary: "گل اسپرت هانکوک با کد K127؛ جایگزین دقیق وقتی بودجه از میشلن پایین‌تر است.",
    description:
      "ونتوس S1 evo3 با کد گل K127 در تجهیزات برخی خودروهای اروپایی هم دیده می‌شود. چسبندگی خشک خوب، ترمز خیس قابل قبول و قیمت پایین‌تر از سه‌برند اروپایی، آن را به گزینه منطقی سدان‌های اسپرت شهری تبدیل کرده است.",
    fitment: ["هیوندای i30 N خط", "کیا سراتو GT خط", "ب‌ام‌و سری ۳ کارکرده", "مزدا ۳"],
    notes: ["کد K127 روی دیواره درج شده است.", "تولید کره؛ تاریخ DOT پیش از خروج از انبار کنترل می‌شود."],
    sizes: [
      { id: "205-55-16", label: "205/55 R16", load: 91, speed: "V", xl: false, price: 14800000, fuel: "C", wet: "A", noise: 71, availability: "موجود" },
      { id: "225-45-17", label: "225/45 ZR17", load: 94, speed: "Y", xl: false, price: 18600000, fuel: "C", wet: "A", noise: 72, availability: "موجود" },
    ],
  },
  {
    slug: "barez-p648",
    brand: "بارز",
    brandEn: "Barez",
    name: "P648 پرمیوم درایو",
    nameEn: "P648 Premium Drive",
    category: "daily",
    season: "چهارفصل",
    origin: "ایران",
    pattern: "نامتقارن",
    featured: true,
    summary: "گل پرتیراژ بارز برای سواری روزانه، تاکسی و کارکرد بالا.",
    description:
      "P648 با نام پرمیوم درایو گل نامتقارن بارز برای استفاده طولانی در شهر و جاده است. سایش کنترل‌شده و در دسترس بودن سایزهای رایج خانواده پژو، دلیل حضور همیشگی‌اش در انبار برادران است. برای ۱۸۵/۶۵R15، مشخصات اعلام‌شده فروشندگان معتبر شامل شاخص بار ۸۸، چسبندگی خیس B، مصرف C و صدای ۷۲ دسی‌بل است.",
    fitment: ["پژو ۲۰۶ و ۲۰۷", "رانا", "سمند", "دنا در تیپ هم‌سایز"],
    notes: [
      "قیمت ۱۸۵/۶۵R14 و ۱۸۵/۶۵R15 مطابق اعلام موجودی فروشگاه‌های تخصصی داخلی ثبت شده است.",
      "نشان Outside به سمت بیرون رینگ باشد.",
      "گارانتی شرکت بارز طبق شرایط درج‌شده روی کارت ضمانت است.",
    ],
    sizes: [
      { id: "185-65-14", label: "185/65 R14", load: 86, speed: "H", xl: false, price: 2550000, fuel: "C", wet: "B", noise: 71, availability: "موجود" },
      { id: "185-65-15", label: "185/65 R15", load: 88, speed: "H", xl: false, price: 3150000, fuel: "C", wet: "B", noise: 72, availability: "موجود" },
      { id: "195-65-15", label: "195/65 R15", load: 91, speed: "H", xl: false, price: 3150000, fuel: "C", wet: "B", noise: 72, availability: "موجود" },
    ],
  },
  {
    slug: "yazd-uranus",
    brand: "یزد تایر",
    brandEn: "Yazd Tire",
    name: "اورانوس",
    nameEn: "Uranus",
    category: "daily",
    season: "چهارفصل",
    origin: "ایران",
    pattern: "نامتقارن",
    summary: "گل شهری یزد تایر؛ نرم‌تر از گزینه‌های خشک، با فرمان‌پذیری قابل استفاده.",
    description:
      "اورانوس یکی از گل‌های شناخته‌شده یزد تایر برای سواری‌های داخلی است. در سایز ۱۸۵/۶۵R14 با شاخص بار ۸۶ و سرعت H عرضه می‌شود و برای مسیر روزانه ۲۰۶، ۲۰۷ و رانا انتخاب متعادلی میان نرمی و دوام است. پیش از خرید، سایز فابریک همان خودرو چک می‌شود.",
    fitment: ["پژو ۲۰۶", "پژو ۲۰۷", "رانا", "تیبا در صورت هم‌سایز بودن"],
    notes: ["رادیال تیوبلس.", "برای محور جلو و عقب گل یکسان ببندید."],
    sizes: [
      { id: "185-65-14", label: "185/65 R14", load: 86, speed: "H", xl: false, price: 2690000, fuel: "C", wet: "B", noise: 71, availability: "موجود" },
    ],
  },
  {
    slug: "bridgestone-dueler-hp-sport",
    brand: "بریجستون",
    brandEn: "Bridgestone",
    name: "دوئلر اچ‌پی اسپرت",
    nameEn: "Dueler H/P Sport",
    category: "suv",
    season: "تابستانه",
    origin: "ژاپن / اروپا",
    pattern: "نامتقارن",
    summary: "لاستیک شاسی‌بلند جاده‌ای؛ برای خودروهایی که خاکی مسیر اصلی‌شان نیست.",
    description:
      "دوئلر H/P Sport گل های‌وی‌پرفورمنس بریجستون برای کراس‌اور و شاسی‌بلند شهری است. پهلو نسبت به لاستیک سواری مقاوم‌تر است و آج برای آسفالت تنظیم شده. مسیر خاکی عمیق خارج از کاربرد این گل است. سایز ۲۳۵/۵۵ روی رینگ ۱۸ و ۱۹ در انبار نگهداری می‌شود.",
    fitment: ["کراس‌اورهای شهری با سایز فابریک ۲۳۵/۵۵", "شاسی‌بلندهای جاده‌ای هم‌شاخص"],
    notes: [
      "شاخص بار این سایزها از لاستیک سواری بالاتر است و نباید با سایز سواری جایگزین شود.",
      "اگر خودرو تمام‌چرخ است، هر چهار حلقه هم‌زمان تعویض می‌شود.",
    ],
    sizes: [
      { id: "235-55-18", label: "235/55 R18", load: 100, speed: "V", xl: false, price: 27500000, fuel: "C", wet: "B", noise: 71, availability: "موجود" },
      { id: "235-55-19", label: "235/55 R19", load: 101, speed: "V", xl: false, price: 31800000, fuel: "C", wet: "B", noise: 72, availability: "محدود" },
    ],
  },
];
