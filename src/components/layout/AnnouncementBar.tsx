export function AnnouncementBar({
  text = "New festive collection live • Shipping across India & internationally",
}: {
  text?: string;
}) {
  return (
    <div className="w-full bg-[var(--olive)] text-[var(--white)] px-4 py-2 text-center text-xs sm:text-[13px] tracking-wide">
      <p className="mx-auto max-w-7xl truncate">{text}</p>
    </div>
  );
}
