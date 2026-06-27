"use server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { isAuthed } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function guard() {
  if (!(await isAuthed())) throw new Error("Not authorized");
}
const str = (v: FormDataEntryValue | null) => String(v ?? "").trim();
const numOrThrow = (v: FormDataEntryValue | null, label: string) => {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) throw new Error(`${label} must be a positive number.`);
  return n;
};

export async function addAnimal(formData: FormData) {
  await guard();
  const name = str(formData.get("name"));
  if (!name) throw new Error("Name is required.");
  const { error } = await supabaseAdmin.from("animals").insert({
    name,
    case_id: str(formData.get("case_id")) || null,
    species: str(formData.get("species")) || null,
    status: str(formData.get("status")) || "under_care",
    rescue_date: str(formData.get("rescue_date")) || null,
    story: str(formData.get("story")) || null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/");
}

export async function addExpenditure(formData: FormData) {
  await guard();
  const title = str(formData.get("title"));
  if (!title) throw new Error("Title is required.");
  const { error } = await supabaseAdmin.from("expenditures").insert({
    title,
    amount: numOrThrow(formData.get("amount"), "Amount"),
    category: str(formData.get("category")) || null,
    spent_on: str(formData.get("spent_on")) || null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/");
}

export async function addPost(formData: FormData) {
  await guard();
  const title = str(formData.get("title"));
  if (!title) throw new Error("Title is required.");
  const slug =
    (str(formData.get("slug")) || title)
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `post-${Date.now()}`;
  const { error } = await supabaseAdmin.from("posts").insert({
    title,
    slug,
    body: str(formData.get("body")) || null,
    published_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message); // unique slug clash surfaces here
  revalidatePath("/");
}
export async function addMember(formData: FormData) {
  await guard();
  const name = str(formData.get("name"));
  if (!name) throw new Error("Name is required.");
  const { error } = await supabaseAdmin.from("members").insert({
    name,
    role: str(formData.get("role")) || "Volunteer",
  });
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteMember(formData: FormData) {
  await guard();
  const id = str(formData.get("id"));
  if (!id) throw new Error("Missing member id.");
  const { error } = await supabaseAdmin.from("members").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin");
}