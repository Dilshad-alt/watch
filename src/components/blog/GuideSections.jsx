import Link from "next/link";

export default function GuideSections({ sections }) {
  return sections.map((section) => (
    <section
      key={section.title}
      className="mt-10 border-t border-black/15 pt-6"
    >
      <h2 className="text-2xl font-medium tracking-tight">{section.title}</h2>
      <p className="mt-3 leading-relaxed text-black/75">
        {section.parts
          ? section.parts.map((part, index) =>
              typeof part === "string" ? (
                part
              ) : (
                <Link
                  key={`${part.href}-${index}`}
                  href={part.href}
                  className="font-medium text-[#101010] underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {part.text}
                </Link>
              )
            )
          : section.text}
      </p>
    </section>
  ));
}
