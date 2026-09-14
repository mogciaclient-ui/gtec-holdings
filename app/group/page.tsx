import Link from "next/link";

export const metadata = {
  title: "グループ企業｜GTEC HOLDINGS",
  description: "GTEC HOLDINGSのグループ企業と、それぞれの事業・採用情報をご紹介します。",
};

const companies = [
  {
    name: "GTEC",
    ja: "株式会社ジー・テック",
    business: "電気通信・土木・電気・伐採工事",
    description: "佐賀県を拠点に、電気通信設備の設計・施工・保守を中心として、土木工事、電気工事、樹木の伐採まで幅広く手掛けています。施工は佐賀・福岡・長崎、設計は九州全域に対応しています。",
    metrics: ["2012年設立", "主要施工エリア 3県", "設計対応 九州全域"],
    url: "https://gtec88.co.jp/",
    recruitUrl: "https://gtec88.co.jp/recruit/",
  },
  {
    name: "GUARD LIFE",
    ja: "ガード・ライフ株式会社",
    business: "警備・防犯カメラ・OA機器・電気通信工事",
    description: "交通誘導や施設警備に加え、防犯カメラの販売・施工、OA環境の整備、電気通信工事を展開。福岡・佐賀・長崎を拠点に、人の目と技術の両輪で地域の安全と便利を支えています。",
    metrics: ["4つの事業領域", "活動エリア 3県", "設立から6年"],
    url: "https://guard-life.pages.dev/",
    recruitUrl: "https://guard-life.pages.dev/recruit",
  },
];

export default function Page() {
  return <main className="subpage">
    <section className="sub-hero"><p>OUR GROUP</p><h1>グループ企業</h1></section>
    <section className="sub-content group-detail"><h2>それぞれの専門性で、<br />地域を支える。</h2>
      <div className="group-detail-list">{companies.map((company, index) => <article key={company.name} className="group-detail-card">
        <p>0{index + 1} / {company.ja}</p><h3>{company.name}</h3><strong>{company.business}</strong><p>{company.description}</p>
        <ul>{company.metrics.map((metric) => <li key={metric}>{metric}</li>)}</ul>
        <div><a href={company.url} target="_blank" rel="noreferrer">公式サイト ↗</a><a href={company.recruitUrl} target="_blank" rel="noreferrer">採用情報 ↗</a></div>
      </article>)}</div>
      <Link className="line-link" href="/">トップへ戻る <span>→</span></Link>
    </section>
  </main>;
}
