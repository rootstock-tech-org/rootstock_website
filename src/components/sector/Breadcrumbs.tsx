import Link from 'next/link';

export default function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav className="sp-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <Link href="/#work">Our work</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
