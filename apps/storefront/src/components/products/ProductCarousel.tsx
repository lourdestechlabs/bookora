"use client";

import type { Product } from "@spree/sdk";
import type { ReactElement } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper as SwiperComponent, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProductCard } from "@/components/products/ProductCard";

interface ProductCarouselProps {
  products: Product[];
  basePath: string;
  /** Optional currency used for analytics in each ProductCard. */
  currency?: string;
}

const NAV_BUTTON_BASE =
  "absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center cursor-pointer rounded-lg bg-white border border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors";

export function ProductCarousel({
  products,
  basePath,
  currency,
}: ProductCarouselProps): ReactElement {
  const t = useTranslations("products");
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<Swiper | null>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          carousel.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateAutoplay = () => {
      const swiper = swiperRef.current;
      if (!swiper) return;
      if (reducedMotion.matches) swiper.autoplay.stop();
      else swiper.autoplay.start();
    };

    updateAutoplay();
    reducedMotion.addEventListener("change", updateAutoplay);
    return () => reducedMotion.removeEventListener("change", updateAutoplay);
  }, []);

  const handleBeforeInit = useCallback((swiper: Swiper) => {
    if (typeof swiper.params.navigation === "object") {
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
    }
  }, []);

  const updateFeaturedSlide = useCallback((swiper: Swiper) => {
    for (const slide of swiper.slides) {
      slide.classList.remove("featured-slide-in-front");
    }

    const nextSlide = swiper.slides.find((slide) =>
      slide.classList.contains(swiper.params.slideNextClass),
    );
    nextSlide?.classList.add("featured-slide-in-front");
  }, []);

  const handleSwiper = useCallback((swiper: Swiper) => {
    swiperRef.current = swiper;
    updateFeaturedSlide(swiper);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      swiper.autoplay.stop();
    } else {
      swiper.autoplay.start();
    }
  }, [updateFeaturedSlide]);

  const updateNavState = useCallback((swiper: Swiper) => {
    updateFeaturedSlide(swiper);
    if (swiper.params.loop) {
      setIsBeginning(false);
      setIsEnd(false);
      return;
    }
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  }, [updateFeaturedSlide]);

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{t("noProductsFound")}</p>
      </div>
    );
  }

  return (
    <div className="relative" ref={carouselRef}>
      <button
        ref={prevRef}
        type="button"
        aria-label={t("carouselPrev")}
        disabled={isBeginning}
        className={`${NAV_BUTTON_BASE} -left-5 ${isBeginning ? "opacity-0" : ""}`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        ref={nextRef}
        type="button"
        aria-label={t("carouselNext")}
        disabled={isEnd}
        className={`${NAV_BUTTON_BASE} -right-5 ${isEnd ? "opacity-0" : ""}`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
      <SwiperComponent
        modules={[Navigation, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        speed={750}
        loop={products.length > 4}
        rewind={products.length > 0 && products.length <= 4}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={handleBeforeInit}
        onSwiper={handleSwiper}
        onSlideChange={updateNavState}
        onSlideChangeTransitionEnd={updateFeaturedSlide}
        onReachBeginning={updateNavState}
        onReachEnd={updateNavState}
        onAfterInit={updateNavState}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 0 },
          768: { slidesPerView: 3, spaceBetween: 0 },
          1024: { slidesPerView: 4, spaceBetween: 0 },
        }}
        className="product-carousel"
      >
        {products.map((product, index) => (
          <SwiperSlide
            key={product.id}
            className="p-1"
          >
            <ProductCard
              product={product}
              basePath={basePath}
              index={index}
              listId="featured-products"
              listName="Featured Products"
              currency={currency}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          </SwiperSlide>
        ))}
      </SwiperComponent>
    </div>
  );
}
