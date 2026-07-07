export function MetricCard({
  label,
  value,
  helper,
  tone = "light"
}: {
  label: string;
  value: string;
  helper: string;
  tone?: "light" | "dark" | "gold";
}) {
  const styles = {
    light: "border-night/10 bg-white/90 text-ink shadow-premium",
    dark: "border-night bg-gradient-to-br from-night to-night-2 text-white shadow-lunar",
    gold: "border-gold/35 bg-gradient-to-br from-[#fff8e8] to-white text-ink shadow-premium"
  };

  return (
    <div className={`rounded-lg border p-5 ${styles[tone]}`}>
      <p className="text-sm font-medium opacity-70">{label}</p>
      <p className="mt-3 text-2xl font-semibold md:text-3xl">{value}</p>
      <p className="mt-2 text-sm opacity-65">{helper}</p>
    </div>
  );
}
