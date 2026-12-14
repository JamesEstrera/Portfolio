"use client";

import { useState } from "react";
import Image from "next/image";

import { documents, type DocumentItem } from "@/data/documents";
import { destinations } from "@/data/destination";
import { galleryPhotos } from "@/data/gallery";

import DestinationsSection from "../destinations/DestinationsSection";
import DocumentCard from "@/components/documentation/DocumentCard";
import DocumentViewer from "@/components/documentation/DocumentViewer";
import PhotoGallery from "@/components/home/PhotoGallery";
import SectionShell from "@/components/ui/SectionShell";

const pad = (value: number) => String(value).padStart(2, "0");

const reflections = [
  {
    title: "Understanding the IT industry",
    text: "Throughout the educational tour, I learned the importance of understanding programming fundamentals, frontend and backend development, and software design patterns. I also realized that Artificial Intelligence can be a helpful tool, but it should not replace our own knowledge and problem-solving skills. Planning, understanding, and verifying our work are still important parts of becoming a capable IT professional.",
  },
  {
    title: "Technology beyond software",
    text: "Our visits to Davao City Central 911 and the Public Safety and Security Office helped me understand how technology supports emergency response, communication, and public safety. I realized that IT is not limited to software development because it also plays an important role in maintaining systems and infrastructure that help protect the community.",
  },
  {
    title: "Growing as an IT professional",
    text: "Overall, this experience encouraged me to continue improving my technical skills, strengthen my foundations, and explore more about the technologies used in real-world environments. It reminded me that becoming an IT professional requires continuous learning, patience, teamwork, and the willingness to adapt to new challenges.",
  },
];

export default function ExpeditionOverview() {
  const [selectedDocument, setSelectedDocument] =
    useState<DocumentItem | null>(null);

  const glance = [
    ["Destinations", pad(destinations.length)],
    ["Documents", pad(documents.length)],
    ["Photographs", pad(galleryPhotos.length)],
    ["Tour length", "1 day"],
  ];

  return (
    <>
      {/* 02 - ABOUT */}
      <SectionShell id="about" index="02" label="ABOUT">
        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          {/* Headline */}
          <div className="flex flex-col justify-between gap-12 px-5 py-10 md:px-10 md:py-14">
            <h2 className="font-display text-6xl uppercase leading-[1] md:text-7xl xl:text-8xl">
              More than
              <br />
              the classroom<span className="text-signal">.</span>
            </h2>

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold uppercase tracking-wide">
              {["Student", "Explorer", "Learner"].map((tag, i) => (
                <li key={tag} className="flex items-center gap-5">
                  {i > 0 && <span className="h-1.5 w-1.5 rounded-full bg-signal" />}
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Story + numbers */}
          <div className="flex flex-col border-t border-ink/15 lg:border-l lg:border-t-0">
            <div className="px-5 py-10 md:px-10 md:py-14">
              <p className="max-w-md text-base leading-8 text-ink/75">
                Welcome to my digital portfolio. This space documents my
                educational tour, showcases the destinations I visited, and
                preserves the experiences, knowledge, and memories I gained
                beyond the classroom. It reflects my journey of learning,
                exploring, and discovering how technology connects with the
                real world.
              </p>

              <a
                href="#destinations"
                className="mt-8 inline-block border-b border-ink pb-1 text-[11px] font-semibold uppercase tracking-wide transition hover:border-signal hover:text-signal"
              >
                See the destinations
              </a>
            </div>

            <ul className="mt-auto grid grid-cols-2 border-t border-ink/15">
              {glance.map(([label, value], i) => (
                <li
                  key={label}
                  className={`px-5 py-6 transition-colors duration-300 hover:bg-signal hover:text-white md:px-8 md:py-8 ${
                    i % 2 === 0 ? "border-r border-ink/15" : ""
                  } ${i < 2 ? "border-b border-ink/15" : ""}`}
                >
                  <span className="block font-display text-5xl leading-none md:text-6xl">
                    {value}
                  </span>
                  <span className="mt-2 block text-[11px] font-semibold uppercase tracking-wide opacity-60">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionShell>

      {/* 03 - DESTINATIONS */}
      <DestinationsSection />

      {/* 04 - DOCUMENTATION */}
      <SectionShell id="documentation" index="04" label="DOCUMENTS">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 px-5 py-8 md:px-10 md:py-10">
          <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
            Tour
            <br />
            documents
          </h2>

          <p className="max-w-xs text-sm leading-6 text-ink/60">
            Official documents and supporting records from the educational
            tour.
          </p>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2 md:p-8 xl:grid-cols-3">
          {documents.map((document) => (
            <DocumentCard
              key={document.title}
              title={document.title}
              category={document.category}
              description={document.description}
              date={document.date}
              image={document.image}
              images={document.images}
              onClick={() => setSelectedDocument(document)}
            />
          ))}
        </div>
      </SectionShell>

      {/* 05 - LEARNINGS */}
      <SectionShell id="learnings" index="05" label="LEARNINGS">
        <div className="border-b border-ink/15 px-5 py-8 md:px-10 md:py-10">
          <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
            What we took
            <br />
            home<span className="text-signal">.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {reflections.map((item, i) => (
              <article
                key={item.title}
                className="grid gap-3 border-b border-ink/15 px-5 py-8 last:border-b-0 md:grid-cols-[64px_1fr] md:px-10"
              >
                <span className="font-display text-3xl text-signal">
                  {pad(i + 1)}
                </span>

                <div>
                  <h3 className="font-display text-2xl uppercase md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/70 md:text-base md:leading-8">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-ink/15 p-5 md:p-8 lg:border-l lg:border-t-0">
            <div className="relative h-full min-h-[340px] overflow-hidden bg-ink">
              <Image
                src="/images/learnings-tour.jpg"
                alt="Students during their educational tour"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <p className="absolute bottom-5 left-5 font-script text-3xl text-white">
                Moments beyond the classroom
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* 06 - GALLERY */}
      <SectionShell id="gallery" index="06" label="GALLERY">
        <PhotoGallery />
      </SectionShell>

      {selectedDocument && (
        <DocumentViewer
          title={selectedDocument.title}
          description={selectedDocument.description}
          fileUrl={selectedDocument.fileUrl}
          images={selectedDocument.images}
          onClose={() => setSelectedDocument(null)}
        />
      )}
    </>
  );
}