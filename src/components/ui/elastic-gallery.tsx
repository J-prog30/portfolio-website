"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export type ElasticGalleryItem = {
  id: string;
  title: string;
  category: string;
  href: string;
  src: string;
  alt: string;
};

export function ElasticGallery({ items }: { items: ElasticGalleryItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  return (
    <div className="elastic-gallery w-full py-4">
      <div
        aria-label="Certificates"
        className="mx-auto flex h-[520px] w-full flex-col gap-2 sm:flex-row sm:gap-3"
        role="list"
      >
        {items.map((item) => {
          const isActive = activeId === item.id;

          return (
            <a
              aria-label={`Open ${item.title} certificate PDF in a new tab`}
              className={`group relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/20 bg-neutral-950 transition-[flex,filter] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none ${
                isActive
                  ? "flex-[4] brightness-100"
                  : "flex-[1] brightness-90 hover:brightness-100"
              }`}
              href={item.href}
              key={item.id}
              onFocus={() => setActiveId(item.id)}
              onMouseEnter={() => setActiveId(item.id)}
              rel="noopener noreferrer"
              role="listitem"
              target="_blank"
            >
              <Image
                alt={item.alt}
                className={`transition-transform duration-1000 motion-reduce:transition-none ${
                  isActive ? "object-contain scale-100" : "object-cover scale-110"
                }`}
                fill
                sizes="(max-width: 639px) 100vw, 35vw"
                src={item.src}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent transition-opacity duration-500 motion-reduce:transition-none ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />

              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
                <div
                  className={`flex flex-col gap-2 transition-all duration-500 motion-reduce:transition-none ${
                    isActive
                      ? "translate-y-0 opacity-100 delay-200"
                      : "translate-y-12 opacity-0"
                  }`}
                >
                  <span className="w-fit rounded-full border border-white/30 bg-white/10 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-black uppercase leading-tight text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <span className="mt-1 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/85">
                    View certificate PDF
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold text-white transition-all duration-500 sm:bottom-5 sm:text-xl sm:uppercase sm:tracking-widest sm:[writing-mode:vertical-rl] ${
                    isActive
                      ? "scale-50 opacity-0"
                      : "scale-100 opacity-100 delay-500"
                  }`}
                >
                  {item.title}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
