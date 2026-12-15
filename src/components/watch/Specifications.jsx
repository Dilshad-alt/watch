export default function Specifications() {
  const specifications = [
    { label: "Movement", value: "Automatic" },
    { label: "Case", value: "Stainless Steel" },
    { label: "Dial", value: "Olive Green" },
    { label: "Bracelet", value: "Metal Link" },
    { label: "Display", value: "Day & Date" },
    { label: "Finish", value: "Polished Steel" },
  ];

  return (
    <section
      id="specifications"
      className="bg-[#eeeeeb] px-5 py-20 text-[#101010] sm:px-8 sm:py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-xs uppercase tracking-[0.4em] opacity-50">
          02 / The details
        </p>

        <h2 className="mt-6 text-4xl font-light tracking-tight sm:text-5xl md:text-7xl lg:text-8xl">
          Engineered
          <br />
          for precision.
        </h2>

        <div className="mt-12 grid grid-cols-1 border-t border-black/20 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {specifications.map((item, index) => (
            <div
              key={item.label}
              className="group border-b border-black/20 py-8 transition-colors duration-300 hover:bg-black/5 sm:px-6 sm:py-10"
            >
              <span className="text-xs opacity-40">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="mt-5 text-xs uppercase tracking-[0.3em] opacity-50 sm:mt-6">
                {item.label}
              </p>

              <h3 className="mt-3 text-2xl font-light md:text-3xl">
                {item.value}
              </h3>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs opacity-50">
          Illustrative specifications for this concept collection.
        </p>
      </div>
    </section>
  );
}