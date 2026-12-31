import Image from 'next/image'
import Link from 'next/link'
import { seasonalCampaign } from '@/app/data/seasonalCampaign'

export default function SeasonalBanner() {
  return (
    <div id="seasonal-banner" className="mb-3 sm:mb-6">
      <Link
        href={seasonalCampaign.href}
        className="group relative flex overflow-hidden rounded-3xl min-h-[202px] sm:min-h-[259px] lg:min-h-[317px] bg-[var(--ink)]"
      >
        <Image
          src={seasonalCampaign.image}
          alt=""
          fill
          sizes="(min-width: 1320px) 1256px, (min-width: 1024px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          className="object-cover object-[70%_center] lg:object-center transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="relative z-10 flex flex-col justify-end w-full px-6 pb-8 lg:px-12 lg:pb-12">
          <h2 className="copperplate-bold-font text-white text-3xl sm:text-4xl lg:text-5xl font-bold drop-shadow-lg mb-5">
            {seasonalCampaign.title}
          </h2>

          <span className="btn-accent inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-full shadow-md group-hover:shadow-lg transition-shadow duration-200 self-start w-fit">
            Explorar colección →
          </span>
        </div>
      </Link>
    </div>
  )
}
