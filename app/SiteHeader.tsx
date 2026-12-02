"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { SiteLocale } from "./locales";
import { ProductNavDropdown, ProductNavMobileGroup } from "./ProductNav";
import { QualityNavDropdown, QualityNavMobileGroup } from "./QualityNav";
import { ResourcesNavDropdown, ResourcesNavMobileGroup } from "./ResourcesNav";
import {
  ApplicationsNavDropdown,
  ApplicationsNavMobileGroup
} from "./ApplicationsNav";

type IconProps = { size?: number; className?: string };

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const headerCopy = {
  en: {
    company: "Company",
    products: "Products",
    quality: "Quality",
    resources: "Resources",
    applications: "Applications",
    contact: "Contact",
    companyName: "Hubei Viking Technology Co., Ltd.",
    menuLabel: "Open navigation menu"
  },
  zh: {
    company: "公司",
    products: "产品",
    quality: "质量",
    resources: "资料",
    applications: "应用",
    contact: "联系",
    companyName: "湖北维京科技有限公司",
    menuLabel: "打开导航菜单"
  },
  vi: {
    company: "Công ty",
    products: "Sản phẩm",
    quality: "Chất lượng",
    resources: "Tài liệu",
    applications: "Ứng dụng",
    contact: "Liên hệ",
    companyName: "Công ty TNHH Công nghệ Hubei Viking",
    menuLabel: "Mở menu điều hướng"
  },
  ko: {
    company: "회사",
    products: "제품",
    quality: "품질",
    resources: "자료",
    applications: "적용 분야",
    contact: "문의",
    companyName: "후베이 바이킹 테크놀로지 유한회사",
    menuLabel: "내비게이션 메뉴 열기"
  },
  ja: {
    company: "会社",
    products: "製品",
    quality: "品質",
    resources: "資料",
    applications: "用途",
    contact: "お問い合わせ",
    companyName: "湖北維京科技有限公司",
    menuLabel: "ナビゲーションメニューを開く"
  },
  es: {
    company: "Empresa",
    products: "Productos",
    quality: "Calidad",
    resources: "Recursos",
    applications: "Aplicaciones",
    contact: "Contacto",
    companyName: "Hubei Viking Technology Co., Ltd.",
    menuLabel: "Abrir menú de navegación"
  },
  pt: {
    company: "Empresa",
    products: "Produtos",
    quality: "Qualidade",
    resources: "Recursos",
    applications: "Aplicações",
    contact: "Contato",
    companyName: "Hubei Viking Technology Co., Ltd.",
    menuLabel: "Abrir menu de navegação"
  },
  ru: {
    company: "Компания",
    products: "Продукция",
    quality: "Качество",
    resources: "Материалы",
    applications: "Применение",
    contact: "Контакты",
    companyName: "Hubei Viking Technology Co., Ltd.",
    menuLabel: "Открыть меню навигации"
  },
  ar: {
    company: "الشركة",
    products: "المنتجات",
    quality: "الجودة",
    resources: "الموارد",
    applications: "التطبيقات",
    contact: "اتصل بنا",
    companyName: "شركة هوبي فايكينغ للتكنولوجيا المحدودة",
    menuLabel: "فتح قائمة التنقل"
  }
} as const;

function asset(path: string) {
  return `${basePath}${path}`;
}

function MenuIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function CloseIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function ArrowRight({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function SiteHeader({
  lang,
  homePath,
  languagePath,
  quoteLabel
}: {
  lang: SiteLocale;
  homePath: string;
  languagePath: string;
  quoteLabel: string;
}) {
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      headerRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((menu) => {
        if (event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
      });
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  const t = headerCopy[lang];
  const homeHref = asset(homePath);

  const navItemsBeforeProducts = [[t.company, `${homeHref}#company`]] as const;
  const navItemsAfterResources = [[t.contact, "#contact"]] as const;

  return (
    <header
      ref={headerRef}
      onClick={(event) => {
        const link = event.target instanceof Element && event.target.closest("a[href]");
        if (link) event.currentTarget.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((menu) => { menu.open = false; });
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const menu = event.target instanceof Element && event.target.closest<HTMLDetailsElement>("details[open]");
        if (menu) {
          menu.open = false;
          menu.querySelector("summary")?.focus();
        }
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/25 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href={homeHref} className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-32 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white sm:h-10 sm:w-40 xl:w-44">
            <Image
              src={asset("/images/banner-logo-header.webp")}
              alt="Viking Technology logo"
              width={520}
              height={150}
              priority
              className="h-full w-full object-contain"
            />
          </span>
          <span className="hidden min-w-0 max-w-[210px] md:block xl:max-w-[300px]">
            <span
              className="block truncate text-sm font-semibold leading-tight text-ink xl:text-base"
              title={t.companyName}
            >
              {t.companyName}
            </span>
            <span className="block text-[11px] font-semibold uppercase leading-5 tracking-[0.18em] text-steel">
              AGM SEPARATOR
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navItemsBeforeProducts.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap text-sm font-medium text-graphite transition hover:text-signal"
            >
              {label}
            </a>
          ))}
          <ProductNavDropdown lang={lang} label={t.products} />
          <QualityNavDropdown lang={lang} label={t.quality} />
          <ResourcesNavDropdown lang={lang} label={t.resources} />
          <ApplicationsNavDropdown lang={lang} label={t.applications} />
          {navItemsAfterResources.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap text-sm font-medium text-graphite transition hover:text-signal"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
          <LanguageSwitcher lang={lang} alternatePath={languagePath} />
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-signal px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-ink xl:px-5 xl:py-3"
          >
            {quoteLabel}
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageSwitcher
            lang={lang}
            alternatePath={languagePath}
            compact
          />
          <details suppressHydrationWarning name="mobile-site-nav" className="group">
            <summary
              aria-label={t.menuLabel}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer list-none items-center justify-center rounded-md border border-line bg-white text-ink"
            >
              <MenuIcon size={20} className="group-open:hidden" />
              <CloseIcon size={20} className="hidden group-open:block" />
            </summary>
            <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-white px-4 py-4">
              <div className="mx-auto grid max-w-7xl gap-2">
                {navItemsBeforeProducts.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-md px-3 py-2 text-sm font-semibold text-graphite hover:bg-frost"
                  >
                    {label}
                  </a>
                ))}
                <ProductNavMobileGroup
                  lang={lang}
                  label={t.products}
                />
                <QualityNavMobileGroup
                  lang={lang}
                  label={t.quality}
                />
                <ResourcesNavMobileGroup
                  lang={lang}
                  label={t.resources}
                />
                <ApplicationsNavMobileGroup
                  lang={lang}
                  label={t.applications}
                />
                {navItemsAfterResources.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-md px-3 py-2 text-sm font-semibold text-graphite hover:bg-frost"
                  >
                    {label}
                  </a>
                ))}
                <div className="mt-2 flex gap-2">
                  <a
                    href="#contact"

                    className="flex-1 rounded-md bg-signal px-3 py-2 text-center text-sm font-semibold text-white"
                  >
                    {quoteLabel}
                  </a>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
