export type Animal = {
  id: string; case_id: string | null; name: string; species: string | null;
  status: "rescued" | "under_care" | "ready" | "adopted" | "fostered";
  rescue_date: string | null; story: string | null; photo_url: string | null;
};
export type Contribution = {
  id: string; donor_name: string | null; amount: number;
  method: string; trx_id: string; created_at: string;
};
export type Expenditure = {
  id: string; title: string; amount: number; category: string | null; spent_on: string | null;
};
export type Member = { id: string; name: string; role: string | null };
export type Post = {
  id: string; title: string; slug: string;
  body: string | null; cover_url: string | null; published_at: string | null;
};