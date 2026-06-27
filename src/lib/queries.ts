import { supabase } from "./supabase";
import type { Animal, Contribution, Expenditure, Member, Post} from "./types";

const GOAL = 120000; // this quarter's goal, BDT

export async function getAnimals(): Promise<Animal[]> {
  const { data } = await supabase.from("animals").select("*")
    .order("rescue_date", { ascending: false });
  return data ?? [];
}

export async function getLedger() {
  const [{ data: ins }, { data: outs }] = await Promise.all([
    supabase.from("contributions").select("*").order("created_at", { ascending: false }),
    supabase.from("expenditures").select("*").order("spent_on", { ascending: false }),
  ]);
  const allContributions = (ins ?? []) as Contribution[];
  const expenditures = (outs ?? []) as Expenditure[];
  const totalIn = allContributions.reduce((s, c) => s + Number(c.amount), 0);
  const totalOut = expenditures.reduce((s, e) => s + Number(e.amount), 0);

  const givenByName: Record<string, number> = {};
  for (const c of allContributions) {
    if (c.donor_name) givenByName[c.donor_name] = (givenByName[c.donor_name] ?? 0) + Number(c.amount);
  }

  return {
    contributions: allContributions.slice(0, 6), // teaser for the homepage card
    expenditures: expenditures.slice(0, 6),
    totalIn, totalOut, balance: totalIn - totalOut, goal: GOAL,
    givenByName,                                  // full totals for the members section
  };
}
export async function getMembers(): Promise<Member[]> {
  const { data } = await supabase.from("members").select("*").order("created_at");
  return data ?? [];
}

const PAGE_SIZE = 25;

export async function getLedgerTotals() {
  const [{ data: ins }, { data: outs }] = await Promise.all([
    supabase.from("contributions").select("amount"),
    supabase.from("expenditures").select("amount"),
  ]);
  const totalIn = (ins ?? []).reduce((s, r) => s + Number(r.amount), 0);
  const totalOut = (outs ?? []).reduce((s, r) => s + Number(r.amount), 0);
  return { totalIn, totalOut, balance: totalIn - totalOut };
}

export async function getContributionsPage(page: number) {
  const from = (page - 1) * PAGE_SIZE;
  const { data, count } = await supabase
    .from("contributions")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);
  return { rows: (data ?? []) as Contribution[], total: count ?? 0, pageSize: PAGE_SIZE };
}

export async function getExpendituresPage(page: number) {
  const from = (page - 1) * PAGE_SIZE;
  const { data, count } = await supabase
    .from("expenditures")
    .select("*", { count: "exact" })
    .order("spent_on", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);
  return { rows: (data ?? []) as Expenditure[], total: count ?? 0, pageSize: PAGE_SIZE };
}
export async function getAdoptableAnimals(): Promise<Animal[]> {
  const { data } = await supabase.from("animals").select("*")
    .in("status", ["ready", "fostered"])
    .order("rescue_date", { ascending: false });
  return data ?? [];
}
const ANIMALS_PAGE_SIZE = 12;

export async function getAnimalsPage(page: number) {
  const from = (page - 1) * ANIMALS_PAGE_SIZE;
  const { data, count } = await supabase
    .from("animals")
    .select("*", { count: "exact" })
    .order("rescue_date", { ascending: false })
    .range(from, from + ANIMALS_PAGE_SIZE - 1);
  return { rows: (data ?? []) as Animal[], total: count ?? 0, pageSize: ANIMALS_PAGE_SIZE };
}

export async function getPosts(): Promise<Post[]> {
  const { data } = await supabase
    .from("posts")
    .select("*")
    .order("published_at", { ascending: false });
  return data ?? [];
}