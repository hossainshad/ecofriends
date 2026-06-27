// BDT with lakh-style grouping: 120000 -> "৳1,20,000"
export const tk = (n: number) => "৳" + Math.round(n).toLocaleString("en-IN");
export const shortDate = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "—";