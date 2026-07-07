export function PageHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">{eyebrow}</p>
      <h1 className="mt-2 max-w-3xl text-3xl font-semibold text-night md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-night/65">{description}</p>
    </div>
  );
}
