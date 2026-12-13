import type { Metadata } from "next";
import { Noto_Sans_JP, DM_Sans } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_JP({ variable: "--font-jp", subsets: ["latin"], weight: ["400", "500", "600"] });
const dm = DM_Sans({ variable: "--font-en", subsets: ["latin"] });

export const metadata: Metadata = { icons: { icon: "/gtec-holdings-logo.jpg", apple: "/gtec-holdings-logo.jpg" }, title: "GTEC HOLDINGS｜地域とともに、これからの価値をつくる", description: "GTEC HOLDINGSの公式Webサイトです。グループ企業、不動産・物件情報、企業情報をご紹介します。" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body className={`${noto.variable} ${dm.variable}`}>{children}</body></html>;
}
