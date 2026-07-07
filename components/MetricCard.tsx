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
    light: "border-night/10 bg-white text-night",
    dark: "border-night bg-night text-white",
    gold: "border-gold/40 bg-[#fff8e8] text-night"
  };

  return (
    <div className={`rounded-lg border p-5 shadow-sm ${styles[tone]}`}>
      <p className="text-sm font-medium opacity-70">{label}</p>
      <p className="mt-3 text-2xl font-semibold md:text-3xl">{value}</p>
      <p className="mt-2 text-sm opacity-65">{helper}</p>
    </div>
  );
}
