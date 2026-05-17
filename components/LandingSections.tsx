"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { MotionDiv, MotionH1, MotionP, MotionSection } from "@/components/Motion";

const ease = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B9975B]">
      <span className="h-px w-10 bg-[#B9975B]" />
      {children}
    </div>
  );
}

function SectionReveal({
  id,
  className = "",
  children
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <MotionSection
      id={id}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.9, ease }}
      className={className}
    >
      {children}
    </MotionSection>
  );
}

type Product = {
  name: string;
  type: string;
  price: string;
  image: string;
};

type PaymentMethod = "alipay" | "wechat";

const paymentMethods: Record<
  PaymentMethod,
  { label: string; brand: string; color: string; description: string }
> = {
  alipay: {
    label: "支付宝",
    brand: "Alipay",
    color: "#1677ff",
    description: "使用支付宝扫码完成付款"
  },
  wechat: {
    label: "微信支付",
    brand: "WeChat Pay",
    color: "#16a34a",
    description: "使用微信扫一扫完成付款"
  }
};

function PaymentQRCode({
  product,
  method
}: {
  product: Product;
  method: PaymentMethod;
}) {
  const cells = useMemo(() => {
    const seedText = `${method}:${product.name}:${product.price}:lumiere`;
    let seed = 0;

    for (let i = 0; i < seedText.length; i += 1) {
      seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
    }

    const size = 25;
    const finder = (x: number, y: number) => {
      const inTopLeft = x < 7 && y < 7;
      const inTopRight = x >= size - 7 && y < 7;
      const inBottomLeft = x < 7 && y >= size - 7;
      const localX = inTopRight ? x - (size - 7) : x;
      const localY = inBottomLeft ? y - (size - 7) : y;
      const inFinder = inTopLeft || inTopRight || inBottomLeft;

      if (!inFinder) return null;
      const border = localX === 0 || localX === 6 || localY === 0 || localY === 6;
      const center = localX >= 2 && localX <= 4 && localY >= 2 && localY <= 4;
      return border || center;
    };

    return Array.from({ length: size * size }, (_, index) => {
      const x = index % size;
      const y = Math.floor(index / size);
      const finderValue = finder(x, y);

      if (finderValue !== null) return finderValue;
      const value = Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233 + seed) * 43758.5453;
      return value - Math.floor(value) > 0.58 || ((x * y + seed) % 11 === 0);
    });
  }, [method, product.name, product.price]);

  return (
    <div className="mx-auto grid w-full max-w-[280px] gap-4">
      <div className="grid aspect-square grid-cols-[repeat(25,minmax(0,1fr))] gap-[2px] bg-white p-5 shadow-[0_18px_46px_rgba(29,29,27,0.12)]">
        {cells.map((active, index) => (
          <span
            key={`${method}-${product.name}-${index}`}
            className={active ? "bg-[#1D1D1B]" : "bg-transparent"}
          />
        ))}
      </div>
      <p className="text-center text-xs leading-6 text-[#6F6A63]">
        演示付款码 · {paymentMethods[method].label} · {product.name}
      </p>
    </div>
  );
}

function PaymentModal({
  product,
  method,
  onSelectMethod,
  onClose
}: {
  product: Product | null;
  method: PaymentMethod | null;
  onSelectMethod: (method: PaymentMethod) => void;
  onClose: () => void;
}) {
  if (!product) return null;

  return (
    <div
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-[80] grid place-items-center bg-[#1D1D1B]/45 px-5 py-8 backdrop-blur-sm"
    >
      <MotionDiv
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.36, ease }}
        className="max-h-[calc(100svh-4rem)] w-full max-w-[920px] overflow-y-auto border border-[#DDD5CB] bg-[#FFFDF8] shadow-[0_28px_90px_rgba(29,29,27,0.24)]"
      >
        <div className="flex items-center justify-between border-b border-[#DDD5CB] px-6 py-5 md:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B9975B]">
              Secure Checkout
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#1D1D1B] md:text-4xl">
              确认并支付
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭支付窗口"
            className="grid h-10 w-10 place-items-center border border-[#DDD5CB] text-xl leading-none text-[#6F6A63] transition-colors hover:border-[#1D1D1B] hover:text-[#1D1D1B]"
          >
            ×
          </button>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-[0.92fr_1.08fr] md:p-8">
          <div className="border border-[#DDD5CB] bg-[#F6F1EA] p-5">
            <div className="aspect-[4/5] bg-[#FFFDF8]">
              <Image
                src={product.image}
                alt={`${product.name} perfume`}
                width={1086}
                height={1448}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="mt-6 flex items-start justify-between gap-5">
              <div>
                <h3 className="font-serif text-3xl font-medium">{product.name}</h3>
                <p className="mt-2 text-sm text-[#6F6A63]">{product.type}</p>
              </div>
              <p className="text-base font-semibold text-[#B9975B]">{product.price}</p>
            </div>
          </div>

          <div>
            <div className="grid gap-3">
              <p className="text-sm font-semibold text-[#1D1D1B]">选择支付方式</p>
              {(Object.keys(paymentMethods) as PaymentMethod[]).map((key) => {
                const item = paymentMethods[key];
                const active = method === key;

                return (
                  <button
                    type="button"
                    key={key}
                    onClick={() => onSelectMethod(key)}
                    className={`flex items-center justify-between border p-5 text-left transition-all ${
                      active
                        ? "border-[#1D1D1B] bg-[#F6F1EA] shadow-[0_12px_32px_rgba(29,29,27,0.08)]"
                        : "border-[#DDD5CB] bg-[#FFFDF8] hover:border-[#B9975B]"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-[8px] text-sm font-bold text-white"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.label.slice(0, 1)}
                      </span>
                      <span>
                        <span className="block text-base font-semibold text-[#1D1D1B]">
                          {item.label}
                        </span>
                        <span className="mt-1 block text-sm text-[#6F6A63]">
                          {item.description}
                        </span>
                      </span>
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9975B]">
                      {item.brand}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 border border-[#DDD5CB] bg-[#F6F1EA] p-6">
              {method ? (
                <PaymentQRCode product={product} method={method} />
              ) : (
                <div className="grid min-h-[300px] place-items-center text-center">
                  <div>
                    <p className="font-serif text-3xl font-medium text-[#1D1D1B]">
                      请选择支付方式
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#6F6A63]">
                      点击支付宝或微信支付后，将生成对应的二维码。
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </MotionDiv>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_38%,rgba(255,253,248,0.95),rgba(246,241,234,0)_34%),linear-gradient(115deg,rgba(246,241,234,1)_0%,rgba(246,241,234,0.82)_46%,rgba(255,253,248,0.45)_100%)]" />
      <div className="container-shell relative grid min-h-[calc(100svh-8rem)] items-center gap-12 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-8">
        <div className="max-w-[620px]">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease }}
            className="mb-6 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#B9975B]"
          >
            LUMIÈRE Eau de Parfum · 50ml · $128
          </MotionDiv>
          <MotionH1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.24, ease }}
            className="font-serif text-[clamp(4rem,9vw,9.4rem)] font-medium leading-[0.86] tracking-normal text-balance"
          >
            A Fragrance Made of Light
          </MotionH1>
          <MotionP
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease }}
            className="mt-8 max-w-[480px] text-base leading-8 text-[#6F6A63] md:text-lg"
          >
            A quiet composition of white florals, warm woods, and soft amber.
          </MotionP>
          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#fragrance"
              className="border border-[#1D1D1B] bg-[#1D1D1B] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F6F1EA] transition-all duration-300 hover:bg-transparent hover:text-[#1D1D1B]"
            >
              Discover the Scent
            </a>
            <a
              href="#collection"
              className="border border-[#B9975B] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1D1D1B] transition-all duration-300 hover:bg-[#B9975B] hover:text-[#FFFDF8]"
            >
              Shop Now
            </a>
          </MotionDiv>
        </div>

        <MotionDiv
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.36, ease }}
          className="relative mx-auto w-full max-w-[600px] justify-self-center lg:justify-self-end"
        >
          <MotionDiv
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute inset-x-10 bottom-1 h-24 rounded-full bg-[#6F4B28]/18 blur-3xl" />
            <Image
              src="/images/perfume-hero.png"
              alt="LUMIÈRE Eau de Parfum bottle"
              width={1086}
              height={1448}
              priority
              className="relative h-auto w-full drop-shadow-[0_32px_58px_rgba(76,58,36,0.22)]"
            />
          </MotionDiv>
        </MotionDiv>
      </div>
    </section>
  );
}

export function ProductStory() {
  return (
    <SectionReveal id="story" className="py-24 md:py-32">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative min-h-[480px] overflow-hidden bg-[#FFFDF8]">
          <Image
            src="/images/perfume-angle-6.png"
            alt="LUMIÈRE atomizer and glass detail"
            width={1086}
            height={1448}
            className="absolute left-1/2 top-1/2 h-[118%] w-auto max-w-none -translate-x-1/2 -translate-y-[47%] object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,253,248,0.22),rgba(255,253,248,0)_42%,rgba(246,241,234,0.18))]" />
        </div>
        <div className="max-w-[610px] lg:pl-10">
          <SectionLabel>Product Story</SectionLabel>
          <h2 className="font-serif text-[clamp(3rem,6vw,6.2rem)] font-medium leading-[0.93]">
            The Memory of Light
          </h2>
          <p className="mt-8 text-lg leading-9 text-[#6F6A63]">
            LUMIÈRE is composed like a room at first morning light: air moving
            through white petals, bergamot lifting the surface, and warm woods
            settling close to the skin.
          </p>
          <p className="mt-6 text-lg leading-9 text-[#6F6A63]">
            It creates an intimate presence rather than a trail, a quiet
            personal aura shaped by florals, cedar, white musk, and soft amber.
          </p>
        </div>
      </div>
    </SectionReveal>
  );
}

export function FragranceNotes() {
  const notes = [
    { title: "Top Notes", items: "Bergamot, White Tea, Orange Blossom" },
    { title: "Heart Notes", items: "White Rose, Jasmine, Iris" },
    { title: "Base Notes", items: "Cedarwood, White Musk, Amber" }
  ];

  return (
    <SectionReveal id="fragrance" className="border-y border-[#DDD5CB] py-24 md:py-28">
      <div className="container-shell">
        <SectionLabel>Fragrance Notes</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-end">
          <h2 className="font-serif text-5xl font-medium leading-tight md:text-7xl">
            Woody florals with a clean amber warmth.
          </h2>
          <p className="max-w-[560px] text-base leading-8 text-[#6F6A63] lg:justify-self-end">
            The scent opens bright and transparent, blooms into white petals,
            then rests on a calm foundation of polished woods and musk.
          </p>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {notes.map((note) => (
            <MotionDiv
              key={note.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease }}
              className="group border border-[#DDD5CB] bg-[#FFFDF8] p-8 shadow-[0_18px_48px_rgba(68,50,29,0.04)] transition-shadow duration-300 hover:shadow-[0_22px_58px_rgba(68,50,29,0.09)]"
            >
              <div className="mb-10 h-px w-full bg-[#DDD5CB] transition-colors duration-300 group-hover:bg-[#B9975B]" />
              <h3 className="font-serif text-3xl font-medium">{note.title}</h3>
              <p className="mt-5 text-sm leading-7 text-[#6F6A63]">{note.items}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

export function Collection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  const products: Product[] = [
    { name: "LUMIÈRE", type: "White Floral Woods", price: "$128", image: "/images/perfume-angle-1.png" },
    { name: "ÉCLAT", type: "Citrus Neroli", price: "$118", image: "/images/perfume-angle-2.png" },
    { name: "OMBRE", type: "Amber Musk", price: "$132", image: "/images/perfume-angle-3.png" }
  ];

  const openPayment = (product: Product) => {
    setSelectedProduct(product);
    setSelectedPaymentMethod(null);
  };

  const closePayment = () => {
    setSelectedProduct(null);
    setSelectedPaymentMethod(null);
  };

  return (
    <SectionReveal id="collection" className="py-24 md:py-32">
      <div className="container-shell">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Collection</SectionLabel>
            <h2 className="font-serif text-5xl font-medium md:text-7xl">
              Three studies in light.
            </h2>
          </div>
          <p className="max-w-[430px] leading-8 text-[#6F6A63]">
            A concise wardrobe of nuanced compositions, each made in small
            batches with fine ingredients and measured restraint.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <MotionDiv
              key={product.name}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease }}
              className="border border-[#DDD5CB] bg-[#FFFDF8] p-8 shadow-[0_18px_42px_rgba(68,50,29,0.04)] transition-shadow duration-300 hover:shadow-[0_22px_58px_rgba(68,50,29,0.1)]"
            >
              <div className="aspect-[4/5] bg-[#F6F1EA]">
                <Image
                  src={product.image}
                  alt={`${product.name} perfume`}
                  width={1086}
                  height={1448}
                  className="h-full w-full object-cover object-center opacity-95"
                />
              </div>
              <div className="mt-7 flex items-start justify-between gap-5">
                <div>
                  <h3 className="font-serif text-3xl font-medium">{product.name}</h3>
                  <p className="mt-2 text-sm text-[#6F6A63]">{product.type}</p>
                </div>
                <p className="text-sm font-medium text-[#B9975B]">{product.price}</p>
              </div>
              <button
                type="button"
                onClick={() => openPayment(product)}
                className="mt-8 inline-block border-b border-[#1D1D1B] pb-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 hover:border-[#B9975B] hover:text-[#B9975B]"
              >
                Buy Now
              </button>
            </MotionDiv>
          ))}
        </div>
      </div>
      <PaymentModal
        product={selectedProduct}
        method={selectedPaymentMethod}
        onSelectMethod={setSelectedPaymentMethod}
        onClose={closePayment}
      />
    </SectionReveal>
  );
}

export function Craftsmanship() {
  return (
    <SectionReveal className="bg-[#FFFDF8] py-24 md:py-32">
      <div className="container-shell grid gap-16 lg:grid-cols-2">
        <div>
          <SectionLabel>Craftsmanship</SectionLabel>
          <h2 className="font-serif text-5xl font-medium leading-tight md:text-7xl">
            Fine ingredients, held with restraint.
          </h2>
        </div>
        <div className="grid gap-10">
          {[
            ["Small batch", "Blended in limited runs to preserve detail, freshness, and balance."],
            ["Glass and light", "A clear architectural bottle designed to catch warm studio light."],
            ["Quiet formulation", "A measured concentration that stays close, elegant, and personal."]
          ].map(([title, copy]) => (
            <div key={title} className="grid gap-5 border-t border-[#DDD5CB] pt-8 md:grid-cols-[160px_1fr]">
              <h3 className="font-serif text-3xl font-medium">{title}</h3>
              <p className="leading-8 text-[#6F6A63]">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

export function Lifestyle() {
  return (
    <SectionReveal className="py-24 md:py-32">
      <div className="container-shell">
        <div className="relative overflow-hidden bg-[#FFFDF8] px-7 py-16 md:px-14 md:py-24 lg:px-20">
          <div className="absolute inset-y-0 right-0 hidden w-[46%] bg-[radial-gradient(circle_at_50%_50%,rgba(185,151,91,0.16),rgba(255,253,248,0)_58%)] lg:block" />
          <div className="relative max-w-[760px]">
            <SectionLabel>Lifestyle</SectionLabel>
            <h2 className="font-serif text-5xl font-medium leading-tight md:text-7xl">
              For Quiet Mornings and Golden Evenings
            </h2>
            <p className="mt-8 max-w-[590px] text-lg leading-9 text-[#6F6A63]">
              Worn with linen in the morning, black tailoring at dinner, or
              silence inside an art space, LUMIÈRE becomes a soft atmosphere
              around the body.
            </p>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

export function Reviews() {
  const reviews = [
    ["An intimate scent with remarkable polish. It feels luminous without becoming sweet.", "Mara V., Paris"],
    ["The kind of fragrance people notice quietly, then remember later.", "Claire D., New York"],
    ["Elegant woods, clean petals, and a warm skin finish. Beautifully restrained.", "Noah L., London"]
  ];

  return (
    <SectionReveal id="journal" className="border-t border-[#DDD5CB] py-24 md:py-28">
      <div className="container-shell">
        <SectionLabel>Reviews</SectionLabel>
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map(([quote, author]) => (
            <blockquote key={author} className="border-t border-[#DDD5CB] pt-8">
              <p className="font-serif text-3xl leading-tight text-[#1D1D1B]">
                “{quote}”
              </p>
              <footer className="mt-8 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#B9975B]">
                {author}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

export function StoreLocation() {
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const mapSrc =
    "https://www.google.com/maps?q=31.222358,121.446068%20Apple%20Jing%27an%2C%201699%20Nanjing%20West%20Road%2C%20Shanghai&z=17&output=embed";
  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=Apple%20Jing%27an%2C%201699%20Nanjing%20West%20Road%2C%20Shanghai";

  return (
    <SectionReveal id="location" className="border-t border-[#DDD5CB] py-20 md:py-24">
      <div className="container-shell">
        <div className="mb-10 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <SectionLabel>Visit Us</SectionLabel>
            <h2 className="font-serif text-5xl font-medium leading-tight md:text-7xl">
              Shanghai · Nanjing West Road
            </h2>
          </div>
          <p className="max-w-[430px] leading-8 text-[#6F6A63]">
            Apple Jing&apos;an, 1699 Nanjing West Road, Shanghai.
          </p>
        </div>
        <div className="relative overflow-hidden border border-[#DDD5CB] bg-[#FFFDF8] shadow-[0_18px_48px_rgba(68,50,29,0.05)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#E8E0D6] bg-[linear-gradient(90deg,rgba(255,253,248,0.56)_1px,transparent_1px),linear-gradient(0deg,rgba(255,253,248,0.58)_1px,transparent_1px),linear-gradient(28deg,transparent_46%,rgba(185,151,91,0.36)_47%,rgba(185,151,91,0.36)_49%,transparent_50%),linear-gradient(128deg,transparent_42%,rgba(111,106,99,0.18)_43%,rgba(111,106,99,0.18)_45%,transparent_46%)] bg-[length:72px_72px,72px_72px,100%_100%,100%_100%]"
          >
            <div className="absolute left-[53%] top-[48%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B9975B]/35 bg-[#B9975B]/15" />
            <div className="absolute left-[53%] top-[48%] -translate-x-1/2 -translate-y-full">
              <div className="relative h-12 w-12 rotate-[-45deg] rounded-full rounded-bl-none border border-[#1D1D1B] bg-[#FFFDF8] shadow-[0_10px_24px_rgba(68,50,29,0.18)]">
                <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B9975B]" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 max-w-[300px] bg-[#FFFDF8]/92 px-5 py-4 shadow-[0_12px_28px_rgba(68,50,29,0.08)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B9975B]">
                Google Maps Location
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-[#1D1D1B]">
                Apple Jing&apos;an
              </p>
              <p className="mt-1 text-sm leading-6 text-[#6F6A63]">
                1699 Nanjing West Road
              </p>
            </div>
          </div>
          <iframe
            title="Google map showing Apple Store on Nanjing West Road in Shanghai"
            src={mapSrc}
            className={`relative h-[360px] w-full border-0 transition-opacity duration-500 md:h-[460px] ${
              isMapLoaded ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
            onLoad={(event) => {
              try {
                if (event.currentTarget.contentWindow?.location.href !== "about:blank") {
                  setIsMapLoaded(true);
                }
              } catch {
                setIsMapLoaded(true);
              }
            }}
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a
          href={mapLink}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block border-b border-[#1D1D1B] pb-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 hover:border-[#B9975B] hover:text-[#B9975B]"
        >
          Open in Google Maps
        </a>
      </div>
    </SectionReveal>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-[#1D1D1B] py-16 text-[#F6F1EA] md:py-20">
      <div className="container-shell grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <div className="font-serif text-4xl font-semibold tracking-[0.28em]">
            LUMIÈRE
          </div>
          <p className="mt-6 max-w-[360px] leading-8 text-[#D8D0C5]">
            A luxury fragrance brand crafted with white florals, warm woods,
            and soft amber.
          </p>
        </div>
        <div>
          <form className="flex flex-col gap-3 border-b border-[#6F6A63] pb-5 sm:flex-row">
            <input
              type="email"
              placeholder="Email address"
              className="min-h-12 flex-1 bg-transparent text-sm text-[#F6F1EA] outline-none placeholder:text-[#9A9288]"
            />
            <button
              type="submit"
              className="border border-[#F6F1EA] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 hover:bg-[#F6F1EA] hover:text-[#1D1D1B]"
            >
              Subscribe
            </button>
          </form>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-[12px] uppercase tracking-[0.22em] text-[#D8D0C5]">
            {["Fragrance", "Story", "Collection", "Journal", "Contact", "Instagram", "Pinterest"].map(
              (item) => (
                <a key={item} href="#" className="transition-colors hover:text-[#F6F1EA]">
                  {item}
                </a>
              )
            )}
          </div>
          <p className="mt-10 text-xs text-[#9A9288]">
            © 2026 LUMIÈRE. Crafted in quiet light.
          </p>
        </div>
      </div>
    </footer>
  );
}
