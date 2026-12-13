import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@ui-sdk/react/carousel";

export type Slide = { src: string; srcSet?: string; width: number; height: number; alt: string };

type Props = {
  slides: Slide[];
  labels: { label: string; previous: string; next: string; choose: string };
};

const control =
  "flex size-12 shrink-0 items-center justify-center rounded-full border border-brass/60 text-brass-bright transition-colors duration-200 hover:bg-brass hover:text-ink data-disabled:opacity-30 data-disabled:hover:bg-transparent data-disabled:hover:text-brass-bright";

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
      <path d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}

/** Footwear photo carousel: native scroll-snap paging, swipe, arrow keys, dot indicators. */
export default function FootwearCarousel({ slides, labels }: Props) {
  return (
    <Carousel aria-label={labels.label} slidesPerPage="auto" className="block">
      <CarouselViewport className="-m-2 overflow-x-auto p-2 [scrollbar-width:none] rounded-[18px]">
        <CarouselContent className="flex gap-6">
          {slides.map((slide, i) => (
            <CarouselItem key={i} className="basis-full md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] shrink-0">
              <figure className="material mat-board stitched relative aspect-square overflow-hidden rounded-[14px] p-6 shadow-[0_14px_30px_-16px_rgb(0_0_0/0.9)] ring-1 ring-rule">
                <span className="eyelet absolute top-4 left-4" aria-hidden="true" />
                <img
                  src={slide.src}
                  srcSet={slide.srcSet}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
                  width={slide.width}
                  height={slide.height}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full rounded-[6px] object-contain"
                />
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>

      <div className="mt-8 flex items-center justify-between gap-6">
        <CarouselIndicatorGroup aria-label={labels.choose} className="flex items-center gap-1">
          {slides.map((_, i) => (
            <CarouselIndicator
              key={i}
              page={i + 1}
              aria-label={`${i + 1}`}
              className="group flex size-8 items-center justify-center rounded-full"
            >
              <span className="block h-1.5 w-3 rounded-full bg-chalk/25 transition-all duration-300 group-hover:bg-chalk/50 group-data-selected:w-7 group-data-selected:bg-brass" />
            </CarouselIndicator>
          ))}
        </CarouselIndicatorGroup>
        <div className="flex gap-3">
          <CarouselPrevious aria-label={labels.previous} className={control}>
            <Chevron dir="left" />
          </CarouselPrevious>
          <CarouselNext aria-label={labels.next} className={control}>
            <Chevron dir="right" />
          </CarouselNext>
        </div>
      </div>
    </Carousel>
  );
}
