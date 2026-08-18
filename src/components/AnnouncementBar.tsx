const messages = [
  "FREE SHIPPING ON ORDERS OVER $200",
  "NEW ARRIVALS — THE LAGOS ATELIER EDIT IS LIVE",
  "ANKARA, ADIRE & ASO-OKE, TAILORED FORWARD",
  "SIGN UP FOR 10% OFF YOUR FIRST ORDER",
];

export default function AnnouncementBar() {
  const loop = [...messages, ...messages];
  return (
    <div className="bg-ink text-cream overflow-hidden">
      <div className="flex whitespace-nowrap py-2 marquee-track w-max">
        {loop.map((m, i) => (
          <span
            key={i}
            className="mx-8 text-[11px] tracking-[0.2em] font-medium uppercase"
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
