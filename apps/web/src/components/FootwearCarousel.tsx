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
  "flex size-12 shrink-0 items-center justify-center rounded-full border border-mist-500/50 text-mist-200 transition-colors duration-200 hover:bg-mist-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-disabled:opacity-30 data-disabled:hover:bg-transparent";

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
      <CarouselViewport className="overflow-x-auto [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg">
        <CarouselContent className="flex gap-6">
          {slides.map((slide, i) => (
            <CarouselItem key={i} className="basis-full md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] shrink-0">
              <figure className="aspect-square overflow-hidden rounded-lg border border-mist-500/15 bg-white/[0.02]">
                <img
                  src={slide.src}
                  srcSet={slide.srcSet}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
                  width={slide.width}
                  height={slide.height}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain"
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
              className="group flex size-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="block size-2 rounded-full bg-mist-500/40 transition-all duration-300 group-hover:bg-mist-400 group-data-selected:w-6 group-data-selected:bg-mist-200" />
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
