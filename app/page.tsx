"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const companies = [
  { no: "01", name: "GTEC", ja: "株式会社ジー・テック", business: "電気通信・土木・電気・伐採工事", description: "佐賀を拠点に、通信インフラの設計・施工・保守から土木、電気、伐採まで幅広く対応。地域の暮らしと事業を技術で支えます。", metrics: [{ value: "2012", label: "設立" }, { value: "3県", label: "主要施工エリア" }, { value: "九州全域", label: "設計対応" }], url: "https://gtec88.co.jp/", recruitUrl: "https://gtec88.co.jp/recruit/", tone: "green" },
  { no: "02", name: "GUARD LIFE", ja: "ガード・ライフ株式会社", business: "警備・防犯カメラ・OA機器・電気通信工事", description: "交通誘導や施設警備を中心に、防犯カメラ、OA環境、通信工事まで展開。人の目と確かな技術で九州の安全を守ります。", metrics: [{ value: "4", label: "事業領域" }, { value: "3県", label: "活動エリア" }, { value: "6年", label: "設立から" }], url: "https://guard-life.pages.dev/", recruitUrl: "https://guard-life.pages.dev/recruit", tone: "sand" },
];

const properties = [
  { no: "01", name: "物件名（仮）", location: "佐賀県 / 所在地未定", status: "現在準備中" },
  { no: "02", name: "物件名（仮）", location: "佐賀県 / 所在地未定", status: "現在準備中" },
];

function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return <div className={`placeholder ${className}`} role="img" aria-label={`${label}のプレースホルダー`}><span>IMAGE PLACEHOLDER</span><small>{label}</small></div>;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".section, .recruit-section, .tenant-banner, .management, .instagram-section, .message-section, .contact-section, footer",
    );
    targets.forEach((target) => target.classList.add("reveal-target"));
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -8%" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="GTEC Holdings ホーム"><span className="brand-mark" aria-hidden="true">GH</span><span>GTEC HOLDINGS</span></Link>
        <nav className="desktop-nav" aria-label="メインナビゲーション">
          <a href="#about">私たちについて</a><a href="#group">グループ企業</a><a href="#property">不動産・物件情報</a><Link href="/company">会社概要</Link><a href="#recruit">採用情報</a><a href="#contact" className="nav-contact">お問い合わせ</a>
        </nav>
        <button className="menu-button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span>{open ? "CLOSE" : "MENU"}</span><i aria-hidden="true" /></button>
        <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`}>
          <nav aria-label="モバイルナビゲーション"><a onClick={close} href="#about">私たちについて</a><a onClick={close} href="#group">グループ企業</a><a onClick={close} href="#property">不動産・物件情報</a><Link onClick={close} href="/company">会社概要</Link><a onClick={close} href="#recruit">採用情報</a><a onClick={close} href="#contact">お問い合わせ</a></nav>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow">GTEC HOLDINGS / SAGA</p><h1 id="hero-title"><span>人と企業</span><span>そして地域の</span><span>未来をつなぐ</span></h1><div className="hero-footer"><p className="hero-lead">グループの力をひとつに<br />地域に必要とされる企業を目指して</p><a className="text-link" href="#about"><span>私たちについて</span><i aria-hidden="true">↘</i></a></div></div>
        <Placeholder label="建物・街並みのメイン写真" className="hero-visual" /><p className="hero-number">01</p>
      </section>

      <section id="about" className="section about-section"><div className="section-index"><span>02</span><p>ABOUT US</p></div><div className="about-content"><p className="kicker">地域とともに これからの価値を</p><h2>それぞれの力を<br />ひとつの未来へ</h2><div className="about-grid"><div className="body-copy"><p>私たちは グループ各社の事業を通して 地域社会と人々の暮らしを支えています</p><p>それぞれの会社が持つ専門性を活かしながら 新しい価値を生み出していきます</p><small>※ 掲載文章は仮テキストです</small><Link className="line-link" href="/about">私たちについて <span>→</span></Link></div><Placeholder label="会社・建物の写真" className="about-image" /></div></div></section>

      <section id="group" className="section group-section"><div className="section-index light"><span>03</span><p>OUR GROUP</p></div><div className="group-content"><div className="section-heading light-heading"><p>GROUP COMPANIES</p><h2>それぞれの専門性で<br />地域を支える</h2></div><div className="company-list">{companies.map((company) => <article className="company-row" key={company.name}><div className="company-no">{company.no}</div><div className="company-info"><p>{company.ja}</p><h3>{company.name}</h3><span>{company.business}</span><p className="company-description">{company.description}</p><dl className="company-stats">{company.metrics.map((metric) => <div key={metric.label}><dt>{metric.value}</dt><dd>{metric.label}</dd></div>)}</dl><div className="company-links"><a href={company.url} target="_blank" rel="noreferrer">Webサイト <Arrow /></a><a href={company.recruitUrl} target="_blank" rel="noreferrer">採用情報 <Arrow /></a></div></div><Placeholder label={`${company.name} イメージ`} className={`company-image ${company.tone}`} /></article>)}</div><Link className="group-all" href="/group">グループ企業一覧 <span>→</span></Link></div></section>

      <section id="recruit" className="recruit-section"><div className="recruit-heading"><p>RECRUIT</p><h2>地域を支える仕事を、<br />次の仲間と。</h2><span>グループ各社で、一緒に働く仲間を募集しています。</span></div><div className="recruit-links"><a href="https://gtec88.co.jp/recruit/" target="_blank" rel="noreferrer"><span><small>株式会社ジー・テック</small>GTEC 採用情報</span><Arrow /></a><a href="https://guard-life.pages.dev/recruit" target="_blank" rel="noreferrer"><span><small>ガード・ライフ株式会社</small>GUARD LIFE 採用情報</span><Arrow /></a></div></section>

      <section id="property" className="section property-section"><div className="section-index"><span>04</span><p>PROPERTY</p></div><div className="property-content"><div className="section-heading"><p>REAL ESTATE</p><h2>暮らしと事業を支える<br />不動産・保有物件</h2><span>保有・管理する物件をご紹介します</span></div><div className="property-grid">{properties.map((property) => <article className="property-card" key={property.no}><Placeholder label={`物件 ${property.no}`} className="property-image" /><div className="property-meta"><span>PROPERTY {property.no}</span><small>{property.status}</small></div><h3>{property.name}</h3><p>{property.location}</p></article>)}</div><Link className="line-link property-link" href="/property">物件情報を見る <span>→</span></Link></div></section>

      <section className="tenant-banner"><div><p>TENANT INFORMATION</p><h2>入居者・テナント募集情報</h2><span>現在 掲載情報を準備しています</span></div><Link href="/property">募集物件を見る <span>→</span></Link></section>

      <section className="management"><Placeholder label="建物管理・改修の写真" className="management-image" /><div className="management-copy"><p>05 / BUILDING MANAGEMENT</p><h2>建物を<br />より良い場所へ</h2><div className="accent-line" /><p>建物の維持・管理を通して 利用する人が快適に過ごせる環境づくりに取り組んでいます</p><small>外観・設備・内装などの改修事例は 今後Instagramでもご紹介します</small></div></section>

      <section id="instagram" className="instagram-section"><div className="instagram-head"><div><p>06 / INSTAGRAM</p><h2>日々の取り組みを<br />Instagramで</h2></div><span className="instagram-link" aria-disabled="true">Instagramを見る <Arrow /></span></div><div className="instagram-grid">{["物件・入居者募集", "建物管理・改修", "グループ企業情報"].map((item, i) => <div className="insta-item" key={item}><Placeholder label={item} /><span>0{i + 1}</span></div>)}</div><p className="todo-note">※ Instagram URL・投稿画像は公開前に差し替えます</p></section>

      <section className="message-section"><Placeholder label="地域・街並みの写真" className="message-image" /><div className="message-overlay"><p>OUR MESSAGE</p><h2>地域とともに<br />次の未来へ</h2><p>グループ企業の力を活かしながら<br />地域社会に必要とされる企業を目指します</p><Link href="/company">会社情報を見る <span>→</span></Link></div></section>

      <section id="contact" className="contact-section"><div><p>07 / CONTACT</p><h2>お問い合わせ</h2><span>事業・物件等についてのお問い合わせはこちらから</span></div><Link href="/contact">お問い合わせ <Arrow /></Link></section>

      <footer><div className="footer-top"><Link className="brand footer-brand" href="/"><span className="brand-mark">GH</span><span>GTEC HOLDINGS</span></Link><div className="footer-nav"><a href="#about">私たちについて</a><a href="#group">グループ企業</a><a href="#property">不動産・物件情報</a><Link href="/company">会社概要</Link><a href="#recruit">採用情報</a><Link href="/contact">お問い合わせ</Link></div></div><div className="footer-bottom"><p>株式会社GTEC HOLDINGS <small>（仮称）</small></p><span>© 2026 GTEC HOLDINGS. ALL RIGHTS RESERVED.</span></div></footer>
    </main>
  );
}
