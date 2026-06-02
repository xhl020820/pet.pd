import Image from "next/image";
import { GalleryCarousel } from "@/components/gallery-carousel";

const services = [
  {
    title: "基础洁净洗护",
    description: "包含梳毛、洗澡、吹干、耳道清洁、指甲修剪、脚底毛修理。",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=82",
    alt: "两只干净的狗狗",
  },
  {
    title: "造型精修",
    description: "泰迪装、萌宠圆脸、局部修剪、换季打薄，保留宠物自然可爱的状态。",
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=82",
    alt: "宠物美容后的卷毛犬",
  },
  {
    title: "猫咪低压洗护",
    description: "安静独立时段，减少犬猫接触，适合敏感、胆小和第一次洗澡的猫咪。",
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=82",
    alt: "干净放松的猫咪",
  },
];

const prices = [
  {
    title: "小型犬洗护",
    price: "¥88",
    items: ["10kg 以下犬只", "基础清洁六项", "香氛护理可选"],
  },
  {
    title: "猫咪洗护",
    price: "¥128",
    items: ["预约独立安静时段", "温和低刺激产品", "长毛猫开结另询"],
  },
  {
    title: "精修造型",
    price: "¥168",
    items: ["按体型与造型计价", "洗护后精剪", "可参考照片沟通"],
  },
];

const testimonials = [
  {
    quote: "我家小比熊很怕吹风，店员一直安抚，剪完脸圆圆的，特别可爱。",
    author: "丸子妈妈",
  },
  {
    quote: "猫咪第一次在外面洗澡，比想象中顺利，回家没有应激，环境也干净。",
    author: "布丁主人",
  },
  {
    quote: "价格提前说清楚，洗护过程能看到，老客户办卡后很省心。",
    author: "可乐爸爸",
  },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/75 bg-white/90 backdrop-blur-[14px]">
        <nav
          className="mx-auto flex min-h-16 w-[min(1120px,calc(100%-32px))] items-center justify-between gap-5 md:min-h-[72px]"
          aria-label="主导航"
        >
          <a className="flex items-center gap-2.5 text-lg font-extrabold md:text-xl" href="#top" aria-label="泡泡爪宠物洗护店首页">
            <span className="grid size-[38px] place-items-center rounded-lg bg-mint text-white shadow-[0_8px_20px_rgba(98,198,183,0.3)]">
              爪
            </span>
            <span>泡泡爪宠物洗护</span>
          </a>
          <div className="hidden items-center gap-6 text-[15px] text-muted md:flex">
            <a className="transition hover:text-ink" href="#services">
              洗护服务
            </a>
            <a className="transition hover:text-ink" href="#prices">
              套餐价格
            </a>
            <a className="transition hover:text-ink" href="#gallery">
              门店环境
            </a>
            <a className="transition hover:text-ink" href="#booking">
              预约到店
            </a>
          </div>
          <a className="hidden min-h-11 items-center justify-center rounded-full bg-coral px-[18px] font-bold text-white shadow-[0_12px_24px_rgba(255,127,110,0.24)] sm:inline-flex" href="tel:13800008888">
            电话预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="relative grid min-h-[660px] items-end overflow-hidden md:min-h-[calc(100vh-72px)]" aria-label="泡泡爪宠物洗护店">
          <Image
            className="object-cover"
            src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1800&q=82"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#122a31]/75 to-[#122a31]/25" />
          <div className="relative mx-auto w-[min(1120px,calc(100%-32px))] py-9 text-white md:py-[52px] md:pt-[84px]">
            <div className="w-[min(660px,100%)]">
              <p className="mb-3.5 font-extrabold text-[#bff3e9]">猫狗洗澡 · 精修造型 · 皮毛护理</p>
              <h1 className="max-w-[760px] text-[42px] font-black leading-[1.04] md:text-[76px]">泡泡爪宠物洗护店</h1>
              <p className="my-[22px] max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
                为每一位毛孩子提供温柔、干净、可见的洗护流程。从基础清洁到造型精修，让宠物舒服，主人放心。
              </p>
              <div className="flex flex-wrap gap-3">
                <a className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-coral px-[18px] font-bold text-white shadow-[0_12px_24px_rgba(255,127,110,0.24)] sm:w-auto" href="#booking">
                  立即预约
                </a>
                <a className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-line bg-white px-[18px] font-bold text-leaf sm:w-auto" href="#prices">
                  查看套餐
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="relative z-[2] mx-auto mt-4 grid w-[min(1120px,calc(100%-32px))] grid-cols-1 gap-3.5 md:-mt-[34px] md:grid-cols-3">
          {[
            ["营业时间", "周一至周日 09:30 - 21:00"],
            ["透明洗护", "可视化操作区，流程清晰可追踪"],
            ["新客礼遇", "首次到店基础洗护享 8 折"],
          ].map(([title, text]) => (
            <div className="rounded-lg border border-line bg-white p-[22px] shadow-soft" key={title}>
              <strong className="mb-1 block text-lg">{title}</strong>
              <span className="text-muted">{text}</span>
            </div>
          ))}
        </div>

        <section className="py-16 md:py-[86px]" id="services">
          <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
            <SectionTitle title="让洗护变成一次舒服的小旅行" description="依据宠物体型、毛量、皮肤状态和性格制定流程，使用温和洗护产品，减少紧张与等待。" />
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
              {services.map((service) => (
                <article className="overflow-hidden rounded-lg border border-line bg-white" key={service.title}>
                  <div className="relative h-[210px]">
                    <Image className="object-cover" src={service.image} alt={service.alt} fill sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-[22px] font-bold">{service.title}</h3>
                    <p className="text-muted">{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sky py-16 md:py-[86px]" id="prices">
          <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
            <SectionTitle title="清楚明白的套餐价格" description="到店前确认体型与毛发情况，无隐藏加价；特殊护理会先沟通再服务。" />
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
              {prices.map((price) => (
                <article className="rounded-lg border border-line bg-white p-6" key={price.title}>
                  <h3 className="mb-2 text-[22px] font-bold">{price.title}</h3>
                  <div className="my-[18px] text-[38px] font-black leading-none text-leaf">
                    {price.price} <small className="text-[15px] font-semibold text-muted">起</small>
                  </div>
                  <ul className="text-muted">
                    {price.items.map((item) => (
                      <li className="border-t border-line py-2" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-[86px]" id="gallery">
          <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
            <SectionTitle title="明亮、干净、少等待的门店环境" />
            <GalleryCarousel />
          </div>
        </section>

        <section className="py-16 md:py-[86px]">
          <div className="mx-auto w-[min(1120px,calc(100%-32px))]">
            <SectionTitle title="附近宠物家长的真实反馈" description="耐心沟通、洗护细致、回家香香软软，是我们每天最想保持的标准。" />
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article className="rounded-lg border border-line bg-white p-6" key={testimonial.author}>
                  <div className="mb-3 text-lg text-[#f3a43b]">★★★★★</div>
                  <p className="text-muted">{testimonial.quote}</p>
                  <strong className="mt-[18px] block">{testimonial.author}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-16 text-white md:py-[86px]" id="booking">
          <Image
            className="object-cover"
            src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1800&q=82"
            alt=""
            fill
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 to-leaf/70" />
          <div className="relative mx-auto grid w-[min(1120px,calc(100%-32px))] grid-cols-1 items-center gap-6 md:grid-cols-[1fr_520px] md:gap-[42px]">
            <div>
              <h2 className="text-3xl font-black leading-[1.12] md:text-[46px]">今天就给毛孩子约一次清爽护理</h2>
              <p className="my-[22px] max-w-2xl text-white/90">
                预约时告诉我们宠物品种、体重、毛发状态和期望服务，我们会帮你安排合适时段。
              </p>
              <div className="flex flex-wrap gap-3">
                <a className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-coral px-[18px] font-bold text-white shadow-[0_12px_24px_rgba(255,127,110,0.24)] sm:w-auto" href="tel:13800008888">
                  拨打 138-0000-8888
                </a>
                <a className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-line bg-white px-[18px] font-bold text-leaf sm:w-auto" href="sms:13800008888">
                  短信咨询
                </a>
              </div>
            </div>
            <aside className="grid gap-5 rounded-lg bg-white/95 p-5 text-ink shadow-soft sm:grid-cols-[190px_1fr] sm:items-center" aria-label="联系信息">
              <figure className="overflow-hidden rounded-lg border border-line bg-sky">
                <Image
                  className="aspect-square object-cover"
                  src="/assets/nan-chizi-pet-map.png"
                  alt="泡泡爪宠物洗护店北京市南池子大街166号位置地图"
                  width={380}
                  height={380}
                />
              </figure>
              <div>
                <h3 className="mb-2 text-[22px] font-bold">门店地址</h3>
                <p className="my-1.5 text-sm leading-relaxed text-muted">北京市南池子大街166号</p>
                <p className="my-1.5 text-sm leading-relaxed text-muted">导航搜索：泡泡爪宠物洗护 / 北京市南池子大街166号</p>
                <p className="my-1.5 text-sm leading-relaxed text-muted">微信预约：BubblePaw888</p>
                <p className="my-1.5 text-sm leading-relaxed text-muted">到店提示：临近普渡寺前巷与汉庭酒店，请按现场交通指引出行。</p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white py-7 text-muted">
        <div className="mx-auto flex w-[min(1120px,calc(100%-32px))] flex-col gap-4 md:flex-row md:justify-between">
          <span>© 2026 泡泡爪宠物洗护店</span>
          <span>干净、温柔、透明的宠物洗护体验</span>
        </div>
      </footer>
    </>
  );
}

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 flex flex-col gap-[22px] md:flex-row md:items-end md:justify-between">
      <h2 className="text-3xl font-black leading-[1.12] md:text-[46px]">{title}</h2>
      {description ? <p className="max-w-[460px] text-muted">{description}</p> : null}
    </div>
  );
}
