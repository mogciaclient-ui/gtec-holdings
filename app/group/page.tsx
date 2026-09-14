import Link from "next/link";
export const metadata={title:"グループ企業｜GTEC HOLDINGS",description:"GTEC HOLDINGSのグループ企業をご紹介します。"};
export default function Page(){return <main className="subpage"><section className="sub-hero"><p>OUR GROUP</p><h1>グループ企業</h1></section><section className="sub-content"><h2>それぞれの専門性で、<br/>地域を支える。</h2><div className="info-table"><div className="info-row"><span>株式会社ジー・テック</span><span>電気通信・土木関連事業</span></div><div className="info-row"><span>株式会社ガードライフ</span><span>警備事業</span></div></div><Link className="line-link" href="/">トップへ戻る <span>→</span></Link></section></main>}
