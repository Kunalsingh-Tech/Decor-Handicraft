import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center">
      <div className="rounded-xl border border-[#D5D9D9] bg-[#FFFFFF] p-10 shadow-xs">
        <p className="font-display text-6xl font-bold text-[#007185]">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0F1111]">Page Not Found</h1>
        <p className="mt-2 text-sm text-[#565959]">
          We couldn&apos;t find the page or decorative item you were looking for.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-champagne rounded-full px-6 py-2.5 text-xs font-bold">
            Go to Homepage
          </Link>
          <Link
            href="/collections"
            className="rounded-full border border-[#D5D9D9] bg-[#F7F8F8] px-6 py-2.5 text-xs font-bold text-[#0F1111]"
          >
            Browse Collections
          </Link>
        </div>
      </div>
    </section>
  );
}
