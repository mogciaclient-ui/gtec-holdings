import "./lp/lp-a.css";
import { lpA } from "./lp/lpA";

export default function Home() {
  return <main className="lp-a" dangerouslySetInnerHTML={{ __html: lpA }} />;
}
