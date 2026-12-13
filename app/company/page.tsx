import Link from "next/link";
export const metadata={title:"会社概要｜GTEC HOLDINGS",description:"GTEC HOLDINGSの会社情報をご紹介します。"};
export default function Page(){return <main className="subpage"><section className="sub-hero"><p>COMPANY</p><h1>会社概要</h1></section><section className="sub-content"><h2>会社情報</h2><div className="info-table"><div className="info-row"><span>会社名</span><span>株式会社GTEC HOLDINGS</span></div><div className="info-row"><span>事業内容</span><span>グループ会社の経営管理、不動産の保有・管理</span></div></div><Link className="line-link" href="/">トップへ戻る <span>→</span></Link></section></main>}
