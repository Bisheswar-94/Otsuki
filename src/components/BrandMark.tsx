import Link from "next/link";
export function BrandMark() {
  return <Link href="/" className="brand" aria-label="OTSUKI home">
    <span className="brand-symbol">O<span>/</span></span>
    <span>OTSUKI</span>
  </Link>;
}
