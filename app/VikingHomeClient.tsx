"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { InquiryForm } from "./InquiryForm";
import type { SiteLocale } from "./locales";
import type { HomeCopy } from "./VikingHome";
import { SiteHeader } from "./SiteHeader";
import { SocialLinks } from "./SocialLinks";
import { FooterQrCodes } from "./FooterQrCodes";

type IconProps = { size?: number; className?: string };
type IconName =
  | "arrow"
  | "badge"
  | "check"
  | "clipboard"
  | "factory"
  | "flask"
  | "globe"
  | "layers"
  | "mail"
  | "menu"
  | "package"
  | "phone"
  | "play"
  | "send"
  | "shield"
  | "top"
  | "truck"
  | "x";
type FooterLink = readonly [string, string];

const ArrowRight = makeIcon("arrow");
const BadgeCheck = makeIcon("badge");
const CheckCircle2 = makeIcon("check");
const ClipboardCheck = makeIcon("clipboard");
const Factory = makeIcon("factory");
const FlaskConical = makeIcon("flask");
const Globe2 = makeIcon("globe");
const Layers3 = makeIcon("layers");
const Mail = makeIcon("mail");
const PackageCheck = makeIcon("package");
const Phone = makeIcon("phone");
const Play = makeIcon("play");
const Send = makeIcon("send");
const ShieldCheck = makeIcon("shield");
const ArrowUp = makeIcon("top");
const Truck = makeIcon("truck");
const X = makeIcon("x");

const icons = [Layers3, ShieldCheck, BadgeCheck, Factory, PackageCheck];
const applicationIcons = [ShieldCheck, Globe2, Layers3, Truck, Factory];
const capabilityIcons = [Factory, ClipboardCheck, Truck, Layers3];
const whyIcons = [BadgeCheck, Truck, PackageCheck, Globe2];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const contactInfo = {
  phone: "+86 18171518528",
  email: "vikingsales@vikingagm.com"
};
const icpLicense = process.env.NEXT_PUBLIC_ICP_LICENSE || "鄂ICP备2026033781号";
const certificationImages = [
  "/images/certification-1-900.webp",
  "/images/certification-2-900.webp",
  "/images/certification-3-900.webp",
  "/images/certification-4-900.webp",
  "/images/certification-5-900.webp"
];
const promoVideo = {
  desktop: "/videos/viking-agm-promo-720p.mp4",
  mobile: "/videos/viking-agm-promo-480p.mp4",
  poster: "/images/viking-agm-promo-poster.webp"
};

function asset(path: string) {
  return `${basePath}${path}`;
}

function localeText(
  lang: SiteLocale,
  en: string,
  zh: string,
  vi: string,
  ko = en,
  ja = en,
  es = en,
  pt = en,
  ru = en,
  ar = en
) {
  return lang === "zh"
    ? zh
    : lang === "vi"
      ? vi
      : lang === "ko"
        ? ko
        : lang === "ja"
          ? ja
          : lang === "es"
            ? es
            : lang === "pt"
              ? pt
              : lang === "ru"
                ? ru
                : lang === "ar" ? ar : en;
}

export function VikingHomeClient({ initialLang, t }: { initialLang: SiteLocale; t: HomeCopy }) {
  const lang = initialLang;
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const footerColumns = Object.entries(t.footer.columns) as Array<
    [string, readonly FooterLink[]]
  >;

  function closeVideo() {
    videoRef.current?.pause();
    setIsVideoOpen(false);
  }

  useEffect(() => {
    if (!isVideoOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        videoRef.current?.pause();
        setIsVideoOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVideoOpen]);

  return (
    <main className="min-h-screen overflow-hidden bg-frost text-ink">
      <SiteHeader
        lang={lang}
        homePath={
          lang === "en" ? "/" : `/${lang}/`
        }
        languagePath={lang === "en" ? "/zh/" : "/"}
        quoteLabel={localeText(
          lang,
          "Request Sample",
          "申请样品",
          "Yêu cầu mẫu",
          "샘플 요청",
          "サンプル依頼",
          "Solicitar muestra",
          "Solicitar amostra",
          "Запросить образец",
          "طلب عينة"
        )}
      />

      <section className="relative min-h-[720px] pt-20">
        <Image
          src={asset(t.hero.image.src)}
          alt={t.hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/86 to-white/18" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,247,250,0.25),rgba(245,247,250,0.9))]" />

        <div className="relative mx-auto grid min-h-[640px] max-w-7xl content-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="min-w-0 max-w-3xl">
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-md border border-line bg-white/88 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-signal shadow-sm">
              <Factory size={16} />
              <span className="truncate">{t.hero.badge}</span>
            </div>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[4rem]">
              <span className="block">{t.hero.title[0]}</span>
              <span className="mt-2 block text-[0.74em] font-extrabold leading-[1.12] text-ink sm:text-[0.82em] lg:text-[0.88em]">
                {t.hero.title[1]}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite sm:text-xl">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-signal px-6 py-3.5 text-base font-semibold text-white shadow-industrial transition hover:bg-ink"
              >
                {localeText(
                  lang,
                  "Request a Sample & Specification Match",
                  "申请样品与规格匹配",
                  "Yêu cầu mẫu và đối chiếu thông số",
                  "샘플 및 사양 검토 요청",
                  "サンプル・仕様確認を依頼",
                  "Solicitar una muestra y revisión de especificaciones",
                  "Solicitar amostra e análise de especificações",
                  "Запросить образец и проверку характеристик",
                  "طلب عينة ومطابقة المواصفات"
                )}
                <Send size={18} />
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 bg-white/88 px-6 py-3.5 text-base font-semibold text-ink transition hover:border-signal hover:text-signal"
              >
                {t.hero.products}
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              {t.hero.proof.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-md border border-white bg-white/82 px-3 py-2 text-sm font-semibold text-graphite shadow-sm"
                >
                  <CheckCircle2 size={16} className="text-signal" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="company" className="relative z-10 -mt-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-md border border-line bg-white p-4 shadow-industrial md:grid-cols-3">
          {t.stats.map((item) => (
            <div key={item.label} className="rounded-md bg-frost px-5 py-5">
              <div className="text-2xl font-bold text-signal">{item.value}</div>
              <div className="mt-1 text-sm font-semibold text-graphite">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-md border border-line bg-white shadow-industrial lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
              {t.video.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {t.video.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-steel">{t.video.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                aria-label={t.video.aria}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-signal px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-ink"
              >
                <Play size={17} />
                {t.video.play}
              </button>
              <span className="rounded-md border border-line bg-frost px-3 py-2 text-sm font-semibold text-graphite">
                {t.video.duration}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            aria-label={t.video.aria}
            className="group relative aspect-video overflow-hidden bg-white text-left lg:self-center"
          >
            <Image
              src={asset(promoVideo.poster)}
              alt={t.video.title}
              fill
              sizes="(min-width: 1024px) 54vw, 100vw"
              loading="lazy"
              className="object-contain transition duration-500 group-hover:scale-[1.01]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/18 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-md border border-white/70 bg-white/92 px-4 py-3 text-sm font-bold text-ink shadow-sm transition group-hover:bg-signal group-hover:text-white sm:bottom-5 sm:left-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-signal text-white group-hover:bg-white group-hover:text-signal">
                <Play size={18} />
              </span>
              {t.video.play}
            </span>
          </button>
        </div>
      </section>

      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/82 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t.video.title}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeVideo();
            }
          }}
        >
          <div className="relative w-full max-w-5xl rounded-md border border-white/15 bg-ink p-3 shadow-industrial sm:p-4">
            <button
              type="button"
              onClick={closeVideo}
              aria-label={t.video.close}
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition hover:bg-white hover:text-ink"
            >
              <X size={20} />
            </button>
            <video
              ref={videoRef}
              poster={asset(promoVideo.poster)}
              controls
              preload="metadata"
              playsInline
              autoPlay
              className="aspect-video w-full rounded-md bg-black"
            >
              <source
                media="(max-width: 767px)"
                src={asset(promoVideo.mobile)}
                type="video/mp4"
              />
              <source src={asset(promoVideo.desktop)} type="video/mp4" />
            </video>
          </div>
        </div>
      )}

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
              {t.company.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {t.company.title}
            </h2>
            <div className="mt-5 grid gap-4">
              {t.company.text.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-steel">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.company.cards.map(([title, text]) => (
                <article
                  key={title}
                  className="rounded-md border border-line bg-white p-5 shadow-sm"
                >
                  <h3 className="font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-steel">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-line bg-white p-4 shadow-industrial">
            <Image
              src={asset(t.company.image.src)}
              alt={t.company.image.alt}
              width={t.company.image.width}
              height={t.company.image.height}
              sizes="(min-width: 1024px) 42vw, 100vw"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-md object-cover"
            />
            <div className="mt-4 grid grid-cols-2 gap-3">
              {(
                lang === "zh"
                  ? [
                      ["2015", "成立时间"],
                      ["65亩", "厂区面积"],
                      ["4000吨", "年产能约"],
                      ["ISO9001", "质量体系"]
                    ]
                  : lang === "vi"
                    ? [
                        ["2015", "Thành lập"],
                        ["65 mẫu", "Khu sản xuất"],
                        ["4.000 tấn", "Công suất năm"],
                        ["ISO9001", "Hệ thống chất lượng"]
                      ]
                    : lang === "ko"
                      ? [
                          ["2015", "설립"],
                          ["65무", "생산 부지"],
                          ["4,000톤", "연간 생산 능력"],
                          ["ISO9001", "품질 시스템"]
                        ]
                      : lang === "ja"
                        ? [
                            ["2015", "設立"],
                            ["65ムー", "生産用地"],
                            ["4,000トン", "年間生産能力"],
                            ["ISO9001", "品質システム"]
                          ]
                        : lang === "es"
                          ? [
                              ["2015", "Fundación"],
                              ["65 mu", "Planta"],
                              ["4.000 t", "Capacidad anual"],
                              ["ISO9001", "Sistema de calidad"]
                            ]
                          : lang === "pt"
                            ? [
                                ["2015", "Fundação"],
                                ["65 mu", "Fábrica"],
                                ["4.000 t", "Capacidade anual"],
                                ["ISO9001", "Sistema da qualidade"]
                              ]
                            : lang === "ru"
                              ? [
                                  ["2015", "Основание"],
                                  ["65 му", "Площадка"],
                                  ["4 000 т", "Мощность в год"],
                                  ["ISO9001", "Система качества"]
                                ]
                    : lang === "ar" ? [["2015", "التأسيس"], ["65 مو", "موقع الإنتاج"], ["4000 طن تقريباً", "الطاقة السنوية"], ["ISO9001", "نظام الجودة"]] : [
                      ["2015", "Established"],
                      ["65 mu", "Production site"],
                      ["4,000 tons", "Annual capacity"],
                      ["ISO9001", "Quality system"]
                    ]
              ).map(([value, label]) => (
                <div key={label} className="rounded-md bg-frost p-4">
                  <div className="text-xl font-bold text-signal">{value}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-graphite">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.values.eyebrow}
          title={t.values.title}
          text={t.values.text}
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-5">
          {t.values.items.map(([title, text], index) => {
            const Icon = icons[index];
            return (
              <article
                key={title}
                className="rounded-md border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-industrial"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-signal/10 text-signal">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-steel">{text}</p>
              </article>
            );
          })}
        </div>
        <div className="mx-auto mt-10 grid max-w-7xl gap-5 md:grid-cols-2">
          {t.values.images.map(([title, text, src]) => (
            <article
              key={title}
              className="overflow-hidden rounded-md border border-line bg-white shadow-sm"
            >
              <Image
                src={asset(src)}
                alt={title}
                width={900}
                height={675}
                sizes="(min-width: 768px) 50vw, 100vw"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl justify-center">
          <a
            href={asset(
              lang === "zh"
                ? "/zh/products/agm-separator/"
                : lang === "vi"
                  ? "/vi/products/agm-separator/"
                  : lang === "ko"
                    ? "/ko/products/agm-separator/"
                    : lang === "ja"
                      ? "/ja/products/agm-separator/"
                      : lang === "es"
                        ? "/es/products/agm-separator/"
                        : lang === "pt"
                          ? "/pt/products/agm-separator/"
                          : lang === "ru"
                            ? "/ru/products/agm-separator/"
                  : lang === "ar" ? "/ar/products/agm-separator/" : "/products/agm-separator/"
            )}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-signal bg-white px-5 py-3 text-sm font-bold text-signal transition hover:bg-signal hover:text-white"
          >
            {localeText(
              lang,
              "Learn more about AGM separator",
              "了解 AGM 隔板产品",
              "Tìm hiểu sản phẩm tấm ngăn AGM",
              "AGM 분리막 제품 보기",
              "AGMセパレーター製品を見る",
              "Conocer el separador AGM",
              "Conhecer o separador AGM",
              "Подробнее об AGM-сепараторе",
              "المزيد عن فواصل AGM"
            )}
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section
        id="applications"
        className="border-y border-line bg-white px-4 py-20 sm:px-6 lg:px-8"
      >
        <SectionHeading
          eyebrow={t.applications.eyebrow}
          title={t.applications.title}
        />
        <div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.applications.items.map((item, index) => {
            const Icon = applicationIcons[index];
            return (
              <div
                key={item}
                className="flex min-h-32 items-center gap-4 rounded-md border border-line bg-frost p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-copper shadow-sm">
                  <Icon size={22} />
                </div>
                <div className="text-base font-bold text-ink">{item}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
              {t.process.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {t.process.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-steel">{t.process.text}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.process.steps.map((step, index) => (
                <div
                  key={step}
                  className="flex min-h-20 items-center gap-4 rounded-md border border-line bg-white p-4 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-signal text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold leading-6 text-ink">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <EvidenceImageSlot
            src={asset(t.process.image.src)}
            alt={t.process.image.alt}
            contain
          />
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <EvidenceImageSlot
            src={asset(t.factory.image.src)}
            alt={t.factory.image.alt}
          />

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
              {t.factory.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {t.factory.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-steel">{t.factory.text}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.factory.items.map(([title, text], index) => {
                const Icon = capabilityIcons[index];
                return (
                  <div key={title} className="rounded-md border border-line bg-white p-5">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-frost text-signal">
                      <Icon size={21} />
                    </div>
                    <h3 className="font-bold text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-steel">{text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="quality"
        className="border-y border-line bg-white px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
              {t.quality.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {t.quality.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-steel">{t.quality.text}</p>
            <div className="mt-8 grid gap-3">
              {t.quality.items.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-md border border-line bg-frost p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-signal shadow-sm">
                    {index + 1}
                  </span>
                  <span className="font-bold text-ink">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-md bg-ink shadow-industrial">
            <Image
              src={asset(t.quality.image.src)}
              alt={t.quality.image.alt}
              width={t.quality.image.width}
              height={t.quality.image.height}
              sizes="(min-width: 1024px) 45vw, 100vw"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute right-5 top-5 rounded-md bg-white/92 px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-ink">
                <FlaskConical size={18} className="text-signal" />
                {localeText(
                  lang,
                  "QC Process",
                  "质量检测流程",
                  "Quy trình kiểm tra",
                  "품질 검사 공정",
                  "品質検査工程",
                  "Proceso de control de calidad",
                  "Processo de controle de qualidade",
                  "Процесс контроля качества",
                  "عملية مراقبة الجودة"
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={localeText(
            lang,
            "Evidence Details",
            "现场证据",
            "Bằng chứng thực tế",
            "현장 근거",
            "現場情報",
            "Evidencia de fábrica",
            "Evidências da fábrica",
            "Производственные подтверждения",
            "تفاصيل الإنتاج والفحص"
          )}
          title={localeText(
            lang,
            "Production, testing and shipment evidence",
            "生产、检测与包装现场",
            "Sản xuất, kiểm tra và chuẩn bị giao hàng",
            "생산, 검사 및 출하 근거",
            "生産、検査、出荷の実例",
            "Producción, inspección y preparación de envíos",
            "Produção, inspeção e preparação para envio",
            "Производство, контроль и подготовка к отгрузке",
            "مشاهد الإنتاج والفحص والتسليم"
          )}
          text={localeText(
            lang,
            "These images show raw-material feeding, roll finishing, thickness inspection and shipment preparation in the manufacturing workflow.",
            "以下图片展示原料上料、卷材后处理、厚度检测和包装出运等实际环节。",
            "Các hình ảnh cho thấy quá trình cấp nguyên liệu, hoàn thiện cuộn, kiểm tra độ dày và chuẩn bị đóng gói giao hàng.",
            "원료 투입, 롤 마감, 두께 검사와 출하 준비의 실제 공정을 보여 줍니다.",
            "原料投入、ロール仕上げ、厚さ検査、出荷準備の実工程を示しています。",
            "Las imágenes muestran la alimentación de materias primas, el acabado de rollos, la inspección de espesor y la preparación del envío.",
            "As imagens mostram a alimentação de matérias-primas, o acabamento de rolos, a inspeção de espessura e a preparação para envio.",
            "На фотографиях показаны подача сырья, отделка рулонов, контроль толщины и подготовка к отгрузке.",
            "توضح الصور تغذية المواد وتجهيز اللفائف وقياس السماكة والتحضير للشحن ضمن سير التصنيع."
          )}
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {(
            lang === "zh"
              ? [
                  [
                    "原料进入生产线",
                    "原料准备和上料按生产安排进入制造流程。",
                    "/images/evidence/factory-raw-material-feed-01.webp",
                    "AGM 隔板原料进入生产线"
                  ],
                  [
                    "收卷与后处理",
                    "卷材完成收卷后进入分切、整理和后续规格处理。",
                    "/images/evidence/factory-roll-finishing-01.webp",
                    "AGM 隔板收卷与后处理"
                  ],
                  [
                    "厚度检测",
                    "厚度检测用于核对隔板尺寸状态，并按客户确认的要求记录检测结果。",
                    "/images/evidence/quality-thickness-test-01.webp",
                    "AGM 隔板厚度检测"
                  ],
                  [
                    "包装与出运",
                    "产品按确认的卷材或片材形式完成包装，并进行托盘和出运准备。",
                    "/images/evidence/shipping-pallet-01.webp",
                    "AGM 隔板包装与出运"
                  ]
                ]
              : lang === "vi"
                ? [
                    [
                      "Cấp nguyên liệu",
                      "Nguyên liệu đã chuẩn bị được đưa vào quy trình theo kế hoạch sản xuất.",
                      "/images/evidence/factory-raw-material-feed-01.webp",
                      "Cấp nguyên liệu cho dây chuyền tấm ngăn AGM"
                    ],
                    [
                      "Hoàn thiện cuộn",
                      "Cuộn thành phẩm được chuyển qua công đoạn cuốn, xẻ và xử lý quy cách.",
                      "/images/evidence/factory-roll-finishing-01.webp",
                      "Hoàn thiện cuộn tấm ngăn AGM"
                    ],
                    [
                      "Kiểm tra độ dày",
                      "Kiểm tra độ dày giúp đối chiếu kích thước với yêu cầu đã xác nhận.",
                      "/images/evidence/quality-thickness-test-01.webp",
                      "Kiểm tra độ dày tấm ngăn AGM"
                    ],
                    [
                      "Đóng gói và giao hàng",
                      "Cuộn hoặc tấm được đóng gói theo dạng đã thống nhất và chuẩn bị lên pallet.",
                      "/images/evidence/shipping-pallet-01.webp",
                      "Đóng gói và giao hàng tấm ngăn AGM"
                    ]
                  ]
                : lang === "ko"
                  ? [
                      [
                        "원료 투입",
                        "준비된 원료가 생산 계획에 따라 제조 공정에 투입됩니다.",
                        "/images/evidence/factory-raw-material-feed-01.webp",
                        "AGM 분리막 원료 투입"
                      ],
                      [
                        "롤 마감",
                        "완성된 롤은 권취, 슬리팅 및 사양 처리 공정을 거칩니다.",
                        "/images/evidence/factory-roll-finishing-01.webp",
                        "AGM 분리막 롤 마감"
                      ],
                      [
                        "두께 검사",
                        "고객과 확인한 요구사항에 따라 치수 상태를 확인합니다.",
                        "/images/evidence/quality-thickness-test-01.webp",
                        "AGM 분리막 두께 검사"
                      ],
                      [
                        "포장 및 출하",
                        "롤 또는 시트를 합의한 형태로 포장하고 팔레트 출하를 준비합니다.",
                        "/images/evidence/shipping-pallet-01.webp",
                        "AGM 분리막 포장 및 출하"
                      ]
                    ]
                  : lang === "ja"
                    ? [
                        [
                          "原料投入",
                          "準備した原料を生産計画に沿って製造工程へ投入します。",
                          "/images/evidence/factory-raw-material-feed-01.webp",
                          "AGMセパレーターの原料投入"
                        ],
                        [
                          "ロール仕上げ",
                          "完成ロールは巻取り、スリット、仕様加工工程へ進みます。",
                          "/images/evidence/factory-roll-finishing-01.webp",
                          "AGMセパレーターのロール仕上げ"
                        ],
                        [
                          "厚さ検査",
                          "顧客と確認した要件に基づいて寸法状態を確認します。",
                          "/images/evidence/quality-thickness-test-01.webp",
                          "AGMセパレーターの厚さ検査"
                        ],
                        [
                          "梱包・出荷",
                          "ロールまたはシートを合意した形状で梱包し、パレット出荷を準備します。",
                          "/images/evidence/shipping-pallet-01.webp",
                          "AGMセパレーターの梱包と出荷"
                        ]
                      ]
                    : lang === "es"
                      ? [
                          ["Alimentación de materia prima", "La materia prima preparada entra al proceso según el plan de producción.", "/images/evidence/factory-raw-material-feed-01.webp", "Alimentación de materia prima para separadores AGM"],
                          ["Acabado de rollos", "Los rollos pasan por bobinado, corte y ajuste de especificaciones.", "/images/evidence/factory-roll-finishing-01.webp", "Acabado de rollos de separador AGM"],
                          ["Inspección de espesor", "El control confirma las dimensiones frente a los requisitos acordados.", "/images/evidence/quality-thickness-test-01.webp", "Inspección de espesor del separador AGM"],
                          ["Embalaje y envío", "Los rollos o láminas se embalan en el formato acordado y se preparan en pallets.", "/images/evidence/shipping-pallet-01.webp", "Embalaje y envío de separadores AGM"]
                        ]
                      : lang === "pt"
                        ? [
                            ["Alimentação de matéria-prima", "A matéria-prima preparada entra no processo conforme o plano de produção.", "/images/evidence/factory-raw-material-feed-01.webp", "Alimentação de matéria-prima para separadores AGM"],
                            ["Acabamento de rolos", "Os rolos passam por bobinamento, corte e ajuste de especificações.", "/images/evidence/factory-roll-finishing-01.webp", "Acabamento de rolos de separador AGM"],
                            ["Inspeção de espessura", "O controle confirma as dimensões conforme os requisitos acordados.", "/images/evidence/quality-thickness-test-01.webp", "Inspeção de espessura do separador AGM"],
                            ["Embalagem e envio", "Rolos ou folhas são embalados no formato acordado e preparados em pallets.", "/images/evidence/shipping-pallet-01.webp", "Embalagem e envio de separadores AGM"]
                          ]
                        : lang === "ru"
                          ? [
                              ["Подача сырья", "Подготовленное сырье поступает в процесс согласно производственному плану.", "/images/evidence/factory-raw-material-feed-01.webp", "Подача сырья для AGM-сепараторов"],
                              ["Отделка рулонов", "Готовые рулоны проходят намотку, резку и обработку под спецификацию.", "/images/evidence/factory-roll-finishing-01.webp", "Отделка рулонов AGM-сепаратора"],
                              ["Контроль толщины", "Проверка подтверждает размеры по согласованным требованиям.", "/images/evidence/quality-thickness-test-01.webp", "Контроль толщины AGM-сепаратора"],
                              ["Упаковка и отгрузка", "Рулоны или листы упаковываются в согласованном формате и готовятся к отправке на паллетах.", "/images/evidence/shipping-pallet-01.webp", "Упаковка и отгрузка AGM-сепараторов"]
                            ]
                          : lang === "ar" ? [
                            ["تغذية المواد", "تدخل المواد المجهزة عملية التصنيع وفق خطة الإنتاج.", "/images/evidence/factory-raw-material-feed-01.webp", "تغذية مواد فواصل AGM"],
                            ["تجهيز اللفائف", "تمر اللفائف باللف والشق وتجهيز المواصفات.", "/images/evidence/factory-roll-finishing-01.webp", "تجهيز لفائف فواصل AGM"],
                            ["قياس السماكة", "تُراجع الأبعاد وفق المتطلبات المتفق عليها مع العميل.", "/images/evidence/quality-thickness-test-01.webp", "قياس سماكة فواصل AGM"],
                            ["التعبئة والشحن", "تُعبأ اللفائف أو الألواح بالشكل المتفق عليه وتُجهز للشحن على منصات.", "/images/evidence/shipping-pallet-01.webp", "تعبئة وشحن فواصل AGM"]
                          ] : [
                  [
                    "Raw material feed",
                    "Prepared raw materials enter the manufacturing workflow according to the production plan.",
                    "/images/evidence/factory-raw-material-feed-01.webp",
                    "AGM separator raw material feeding"
                  ],
                  [
                    "Roll finishing",
                    "Finished rolls move through winding, slitting and specification handling.",
                    "/images/evidence/factory-roll-finishing-01.webp",
                    "AGM separator roll finishing"
                  ],
                  [
                    "Thickness inspection",
                    "Thickness checks help verify dimensional condition against the requirements confirmed with the customer.",
                    "/images/evidence/quality-thickness-test-01.webp",
                    "AGM separator thickness testing"
                  ],
                  [
                    "Packing and shipment",
                    "Rolls or sheets are packed to the confirmed format and prepared for palletized shipment.",
                    "/images/evidence/shipping-pallet-01.webp",
                    "AGM separator packing and shipment"
                  ]
                            ]
          ).map(([title, text, src, alt]) => (
            <article
              key={title}
              className="overflow-hidden rounded-md border border-line bg-white shadow-sm"
            >
              <Image
                src={asset(src)}
                alt={alt}
                width={1200}
                height={900}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <CertificationBanner lang={lang} />

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
              {t.certifications.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {t.certifications.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-steel">
              {t.certifications.text}
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.certifications.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-md border border-line bg-white p-4 shadow-sm"
                >
                  <CheckCircle2 size={18} className="shrink-0 text-signal" />
                  <span className="text-sm font-bold leading-6 text-ink">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold leading-6 text-amber-900">
              {t.certifications.note}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.why.eyebrow}
          title={t.why.title}
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.why.items.map(([title, text], index) => {
            const Icon = whyIcons[index];
            return (
              <article key={title} className="rounded-md bg-ink p-6 text-white">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-md bg-white/10 text-white">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/72">{text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
              {t.faq.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {t.faq.title}
            </h2>
          </div>
          <div className="grid gap-4">
            {t.faq.items.map(([question, answer]) => (
              <article
                key={question}
                className="rounded-md border border-line bg-frost p-5"
              >
                <h3 className="font-bold text-ink">{question}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/58">
              {t.form.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              {t.form.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
              {t.form.text}
            </p>
            <div className="mt-6 grid gap-3">
              {t.form.hints.map((hint) => (
                <div
                  key={hint}
                  className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/78"
                >
                  <CheckCircle2 size={16} className="shrink-0 text-white" />
                  {hint}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-md border border-white/10 bg-white/5 p-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 text-white" size={20} />
                <div>
                  <p className="font-bold">Hubei Viking Technology Co., Ltd.</p>
                  <p className="mt-2 text-sm leading-6 text-white/68">
                    AGM Battery Separator / Absorbent Glass Mat Separator
                  </p>
                  <div className="mt-4 grid gap-2 text-sm font-semibold text-white/78">
                    <CopyContactButton
                      label="TEL"
                      value={contactInfo.phone}
                      lang={lang}
                    />
                    <CopyContactButton
                      label="E-mail"
                      value={contactInfo.email}
                      lang={lang}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <InquiryForm
            lang={lang}
            defaultInterestedProduct={
              lang === "zh"
                ? "AGM 隔板样品与规格匹配"
                : lang === "vi"
                  ? "Yêu cầu mẫu và đối chiếu thông số tấm ngăn AGM"
                  : lang === "ko"
                    ? "AGM 분리막 샘플 및 사양 검토"
                    : lang === "ja"
                      ? "AGMセパレーターのサンプル・仕様確認"
                      : lang === "es"
                        ? "Muestra de separador AGM y revisión de especificaciones"
                        : lang === "pt"
                          ? "Amostra de separador AGM e análise de especificações"
                          : lang === "ru"
                            ? "Образец AGM-сепаратора и проверка характеристик"
                  : lang === "ar" ? "عينة فاصل AGM ومطابقة المواصفات" : "AGM separator sample and specification match"
            }
            messagePlaceholder={t.form.placeholders.message}
          />
        </div>
      </section>

      <footer className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-white p-2">
                <Image
                  src={asset(t.footer.logo.src)}
                  alt={t.footer.logo.alt}
                  width={t.footer.logo.width}
                  height={t.footer.logo.height}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-bold text-ink">Hubei Viking Technology Co., Ltd.</p>
                <p className="text-sm text-steel">湖北维京科技有限公司</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-steel">
              {t.footer.description}
            </p>
            {icpLicense && (
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-semibold text-steel transition hover:text-signal"
              >
                {icpLicense}
              </a>
            )}
            <SocialLinks lang={lang} />
            <FooterQrCodes
              lang={lang}
              wechatLabel={t.footer.qrImages[0][0]}
              mobileLabel={t.footer.qrImages[1][0]}
              wechatAnchor
              className="mt-6 max-w-md"
            />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map(([title, links]) => (
              <div key={title}>
                <h3 className="font-bold text-ink">{title}</h3>
                <div className="mt-4 grid gap-2">
                  {links.map(([label, href]) => (
                    <a
                      key={`${title}-${label}`}
                      href={asset(href)}
                      className="text-sm text-steel transition hover:text-signal"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>
      <QuickContactDock lang={lang} />
    </main>
  );
}

function QuickContactDock({ lang }: { lang: SiteLocale }) {
  const [copiedContact, setCopiedContact] = useState<"phone" | "email" | null>(
    null
  );
  const labels =
    lang === "zh"
      ? {
          phone: "电话",
          wechat: "微信",
          email: "邮箱",
          copyPhone: "复制电话",
          openWechat: "查看微信二维码",
          copyEmail: "复制邮箱",
          backTop: "返回顶部",
          copied: "已复制"
        }
      : lang === "vi"
        ? {
            phone: "Điện thoại",
            wechat: "WeChat",
            email: "Email",
            copyPhone: "Sao chép số điện thoại",
            openWechat: "Xem mã QR WeChat",
            copyEmail: "Sao chép email",
            backTop: "Về đầu trang",
            copied: "Đã sao chép"
          }
        : lang === "ko"
          ? {
              phone: "전화",
              wechat: "WeChat",
              email: "이메일",
              copyPhone: "전화번호 복사",
              openWechat: "WeChat QR 코드 보기",
              copyEmail: "이메일 복사",
              backTop: "맨 위로",
              copied: "복사됨"
            }
          : lang === "ja"
            ? {
                phone: "電話",
                wechat: "WeChat",
                email: "メール",
                copyPhone: "電話番号をコピー",
                openWechat: "WeChat QRコードを表示",
                copyEmail: "メールをコピー",
                backTop: "ページ上部へ",
              copied: "コピーしました"
              }
            : lang === "es"
              ? {
                  phone: "Teléfono",
                  wechat: "WeChat",
                  email: "Correo",
                  copyPhone: "Copiar teléfono",
                  openWechat: "Ver código QR de WeChat",
                  copyEmail: "Copiar correo",
                  backTop: "Volver arriba",
                  copied: "Copiado"
                }
              : lang === "pt"
                ? {
                    phone: "Telefone",
                    wechat: "WeChat",
                    email: "E-mail",
                    copyPhone: "Copiar telefone",
                    openWechat: "Ver QR do WeChat",
                    copyEmail: "Copiar e-mail",
                    backTop: "Voltar ao topo",
                    copied: "Copiado"
                  }
                : lang === "ru"
                  ? {
                      phone: "Телефон",
                      wechat: "WeChat",
                      email: "E-mail",
                      copyPhone: "Копировать телефон",
                      openWechat: "Показать QR-код WeChat",
                      copyEmail: "Копировать e-mail",
                      backTop: "Наверх",
                      copied: "Скопировано"
                    }
        : lang === "ar" ? {
          phone: "الهاتف", wechat: "WeChat", email: "البريد الإلكتروني", copyPhone: "نسخ الهاتف", openWechat: "عرض رمز WeChat", copyEmail: "نسخ البريد الإلكتروني", backTop: "العودة للأعلى", copied: "تم النسخ"
        } : {
          phone: "TEL",
          wechat: "WeChat",
          email: "E-mail",
          copyPhone: "Copy phone",
          openWechat: "View WeChat QR code",
          copyEmail: "Copy email",
          backTop: "Back to top",
          copied: "Copied"
        };

  const items = [
    {
      id: "phone" as const,
      label: labels.phone,
      value: contactInfo.phone,
      aria: `${labels.copyPhone}: ${contactInfo.phone}`,
      Icon: Phone
    },
    {
      id: "email" as const,
      label: labels.email,
      value: contactInfo.email,
      aria: `${labels.copyEmail}: ${contactInfo.email}`,
      Icon: Mail
    }
  ];

  async function copyContact(id: "phone" | "email", value: string) {
    const copied = await copyToClipboard(value);

    if (!copied) {
      window.prompt("Copy this contact detail:", value);
      return;
    }

    setCopiedContact(id);
    window.setTimeout(() => {
      setCopiedContact((current) => (current === id ? null : current));
    }, 1800);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scrollToWechat() {
    document.getElementById("wechat-qr")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  return (
    <div className="fixed bottom-5 right-4 z-40 hidden flex-col gap-2 sm:top-1/2 sm:flex sm:-translate-y-1/2">
      <button
        type="button"
        onClick={scrollToWechat}
        aria-label={labels.openWechat}
        className="group relative flex h-12 w-12 items-center justify-center rounded-md bg-signal text-white shadow-industrial transition hover:bg-ink focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ink"
      >
        <span className="pointer-events-none absolute right-14 hidden min-w-max translate-x-2 rounded-md bg-ink px-3 py-2 text-xs font-bold text-white opacity-0 shadow-industrial transition group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100 sm:block">
          {labels.openWechat}
        </span>
        <span className="text-xs font-black">{lang === "zh" ? "微" : "W"}</span>
      </button>
      {items.map(({ id, label, value, aria, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => copyContact(id, value)}
          aria-label={aria}
          className="group relative flex h-12 w-12 items-center justify-center rounded-md bg-signal text-white shadow-industrial transition hover:bg-ink focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ink"
        >
          <span
            className={`pointer-events-none absolute right-14 min-w-max rounded-md bg-ink px-3 py-2 text-xs font-bold text-white shadow-industrial transition ${
              copiedContact === id
                ? "translate-x-0 opacity-100"
                : "hidden translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100 sm:block"
            }`}
          >
            {copiedContact === id ? labels.copied : `${label}: ${value}`}
          </span>
          <Icon size={22} />
        </button>
      ))}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={labels.backTop}
        className="group relative flex h-12 w-12 items-center justify-center rounded-md bg-ink text-white shadow-industrial transition hover:bg-signal focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ink"
      >
        <span className="pointer-events-none absolute right-14 hidden min-w-max translate-x-2 rounded-md bg-ink px-3 py-2 text-xs font-bold text-white opacity-0 shadow-industrial transition group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100 sm:block">
          {labels.backTop}
        </span>
        <ArrowUp size={22} />
      </button>
    </div>
  );
}

function CertificationBanner({ lang }: { lang: SiteLocale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = certificationImages[activeIndex];
  const labels =
    lang === "zh"
      ? {
          previous: "上一张资质材料",
          next: "下一张资质材料",
          item: "资质材料",
          counter: "张"
        }
      : lang === "vi"
        ? {
            previous: "Tài liệu trước",
            next: "Tài liệu tiếp theo",
            item: "Tài liệu chứng nhận",
            counter: "trên"
          }
        : lang === "ko"
          ? {
              previous: "이전 인증 자료",
              next: "다음 인증 자료",
              item: "인증 자료",
              counter: "/"
            }
          : lang === "ja"
            ? {
                previous: "前の認証資料",
                next: "次の認証資料",
                item: "認証資料",
                counter: "/"
              }
            : lang === "es"
              ? {
                  previous: "Documento anterior",
                  next: "Documento siguiente",
                  item: "Documento de certificación",
                  counter: "de"
                }
              : lang === "pt"
                ? {
                    previous: "Documento anterior",
                    next: "Próximo documento",
                    item: "Documento de certificação",
                    counter: "de"
                  }
                : lang === "ru"
                  ? {
                      previous: "Предыдущий документ",
                      next: "Следующий документ",
                      item: "Сертификационный документ",
                      counter: "из"
                    }
        : lang === "ar" ? {
          previous: "وثيقة التأهيل السابقة", next: "وثيقة التأهيل التالية", item: "وثيقة التأهيل", counter: "من"
        } : {
          previous: "Previous qualification material",
          next: "Next qualification material",
          item: "Qualification material",
          counter: "of"
        };

  function showPrevious() {
    setActiveIndex((index) =>
      index === 0 ? certificationImages.length - 1 : index - 1
    );
  }

  function showNext() {
    setActiveIndex((index) =>
      index === certificationImages.length - 1 ? 0 : index + 1
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-line bg-white shadow-industrial">
      <div className="relative bg-frost p-4">
        <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-md bg-white">
          <Image
            src={asset(activeImage)}
            alt={`${labels.item} ${activeIndex + 1}`}
            width={900}
            height={1200}
            sizes="(min-width: 1024px) 45vw, 100vw"
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
        <button
          type="button"
          onClick={showPrevious}
          aria-label={labels.previous}
          className="absolute left-7 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-ink/86 text-2xl font-bold leading-none text-white shadow-sm transition hover:bg-signal focus:outline-none focus:ring-2 focus:ring-white"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label={labels.next}
          className="absolute right-7 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-ink/86 text-2xl font-bold leading-none text-white shadow-sm transition hover:bg-signal focus:outline-none focus:ring-2 focus:ring-white"
        >
          ›
        </button>
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="flex gap-2">
          {certificationImages.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${labels.item} ${index + 1}`}
              className={`h-2.5 rounded-full transition ${
                index === activeIndex ? "w-8 bg-signal" : "w-2.5 bg-line"
              }`}
            />
          ))}
        </div>
        <p className="text-sm font-semibold text-steel">
          {lang === "zh"
            ? `${activeIndex + 1} / ${certificationImages.length} ${labels.counter}`
            : lang === "ko" || lang === "ja"
              ? `${activeIndex + 1} / ${certificationImages.length}`
              : `${activeIndex + 1} ${labels.counter} ${certificationImages.length}`}
        </p>
      </div>
    </div>
  );
}

function CopyContactButton({
  label,
  value,
  lang
}: {
  label: string;
  value: string;
  lang: SiteLocale;
}) {
  const [copied, setCopied] = useState(false);
  const copiedLabel = localeText(
    lang,
    "Copied",
    "已复制",
    "Đã sao chép",
    "복사됨",
    "コピーしました",
    "Copiado",
    "Copiado",
    "Скопировано",
    "تم النسخ"
  );

  async function copyValue() {
    const didCopy = await copyToClipboard(value);

    if (!didCopy) {
      window.prompt("Copy this contact detail:", value);
      return;
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copyValue}
      className="text-left transition hover:text-white focus:outline-none focus:text-white"
      aria-label={`Copy ${label}: ${value}`}
    >
      {label}: {copied ? copiedLabel : value}
    </button>
  );
}

async function copyToClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

function makeIcon(name: IconName) {
  return function Icon({ size = 20, className = "" }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        {iconPath(name)}
      </svg>
    );
  };
}

function iconPath(name: IconName) {
  switch (name) {
    case "arrow":
      return (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      );
    case "badge":
      return (
        <>
          <path d="M12 3 4.5 6v6c0 4.4 3 7.8 7.5 9 4.5-1.2 7.5-4.6 7.5-9V6L12 3Z" />
          <path d="m8.5 12 2.2 2.2 4.8-5" />
        </>
      );
    case "check":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.6 2.6L16.5 9" />
        </>
      );
    case "clipboard":
      return (
        <>
          <path d="M9 4h6l1 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2l1-2Z" />
          <path d="M9 6h6" />
          <path d="m8 13 2 2 5-5" />
        </>
      );
    case "factory":
      return (
        <>
          <path d="M3 21V9l6 4V9l6 4h6v8H3Z" />
          <path d="M17 13V5h3v8" />
          <path d="M7 17h.01" />
          <path d="M11 17h.01" />
          <path d="M15 17h.01" />
        </>
      );
    case "flask":
      return (
        <>
          <path d="M9 3h6" />
          <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
          <path d="M8 15h8" />
        </>
      );
    case "globe":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18" />
          <path d="M12 3a14 14 0 0 0 0 18" />
        </>
      );
    case "layers":
      return (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </>
      );
    case "mail":
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      );
    case "menu":
      return (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      );
    case "package":
      return (
        <>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M4 7.5 12 12l8-4.5" />
          <path d="M12 12v9" />
          <path d="m8.5 15 1.5 1.5 3.5-4" />
        </>
      );
    case "phone":
      return (
        <>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
        </>
      );
    case "play":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m10 8 6 4-6 4V8Z" />
        </>
      );
    case "send":
      return (
        <>
          <path d="m22 2-7 20-4-9-9-4 20-7Z" />
          <path d="M22 2 11 13" />
        </>
      );
    case "top":
      return (
        <>
          <path d="m12 5-7 7" />
          <path d="m12 5 7 7" />
          <path d="M12 5v14" />
        </>
      );
    case "shield":
      return (
        <>
          <path d="M12 3 5 6v6c0 4 2.8 7.5 7 9 4.2-1.5 7-5 7-9V6l-7-3Z" />
          <path d="m8.5 12 2.2 2.2 4.8-5" />
        </>
      );
    case "truck":
      return (
        <>
          <path d="M3 7h11v9H3V7Z" />
          <path d="M14 10h4l3 3v3h-7v-6Z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </>
      );
    case "x":
      return (
        <>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </>
      );
  }
}

function SectionHeading({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-base leading-8 text-steel">{text}</p>}
    </div>
  );
}

function EvidenceImageSlot({ src, alt, contain = false }: {
  src: string;
  alt: string;
  contain?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-md bg-ink shadow-industrial">
      <Image
        src={src}
        alt={alt}
        width={1400}
        height={1000}
        sizes="(min-width: 1024px) 45vw, 100vw"
        loading="lazy"
        unoptimized={src.endsWith(".svg")}
        className={contain ? "aspect-[16/9] w-full bg-white object-contain" : "aspect-[7/5] w-full object-cover"}
      />
    </div>
  );
}
