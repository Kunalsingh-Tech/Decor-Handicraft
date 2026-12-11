import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getAllCollections } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Signature Collections',
  description:
    'Explore curated handicraft collections from DECOR HANDICRAFT — solid brass bowls, vases, trays, copperware, resin art, and sculptural décor.',
  alternates: { canonical: '/collections' },
};

export default function CollectionsPage() {
  const collections = getAllCollections();

  return (
    <section className="mx-auto max-w-[1500px] px-3 pb-20 pt-6 sm:px-6">
      <div className="mb-6 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-5 sm:p-7">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">All Departments</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1111] sm:text-4xl">
          Signature Handicraft Collections
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#565959]">
          Explore eighteen curated handicraft categories crafted in brass, copper, resin, horn, and bronze.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((col) => (
          <Link
            key={col.slug}
            href={`/collections/${col.slug}`}
            className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-4 shadow-xs transition-shadow hover:shadow-md"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden rounded bg-[#F7F8F8]">
                <Image
                  src={col.heroImage}
                  alt={col.name}
                  fill
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-[#007185]">
                {col.materialFocus}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#0F1111] group-hover:text-[#007185]">
                {col.name}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#565959]">{col.description}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#007185]">
              Explore collection <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
