import AdminForm from "@/components/AdminForm";
import { Field, Input, Textarea, Select } from "@/components/Field";
import { addAnimal, addExpenditure, addPost, addMember, deleteMember } from "./actions";
import { getMembers } from "@/lib/queries";

function Card({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-surface p-6 shadow-card">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <p className="mb-4 mt-1 text-sm text-muted">{hint}</p>
      {children}
    </section>
  );
}

export default async function AdminDashboard() {
  const members = await getMembers();

  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold tracking-tight">Dashboard</h1>
      <p className="mb-8 mt-2 text-muted">Anything you add here goes live on the public site immediately.</p>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Add a rescue" hint="Appears in “The ones we’re funding.”">
          <AdminForm action={addAnimal} submitLabel="Add animal">
            <Field label="Name"><Input name="name" required placeholder="Laika" /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Case ID"><Input name="case_id" placeholder="EF-2026-032" /></Field>
              <Field label="Species"><Input name="species" placeholder="dog" /></Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Status">
                <Select name="status" defaultValue="under_care">
                  <option value="rescued">Just rescued</option>
                  <option value="under_care">Under care</option>
                  <option value="ready">Ready to adopt</option>
                  <option value="adopted">Adopted</option>
                  <option value="fostered">Fostered</option>
                </Select>
              </Field>
              <Field label="Rescue date"><Input name="rescue_date" type="date" /></Field>
            </div>
            <Field label="Story"><Textarea name="story" placeholder="Where they came from, what they need…" /></Field>
          </AdminForm>
        </Card>

        <Card title="Record spending" hint="Hits the public ledger and the balance.">
          <AdminForm action={addExpenditure} submitLabel="Record expense">
            <Field label="What was it for"><Input name="title" required placeholder="Vet — Laika’s paw treatment" /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Amount (৳)"><Input name="amount" type="number" min="1" required placeholder="3200" /></Field>
              <Field label="Category"><Input name="category" placeholder="vet" /></Field>
            </div>
            <Field label="Date"><Input name="spent_on" type="date" /></Field>
          </AdminForm>
        </Card>

        <Card title="Publish an update" hint="A short post for the Stories feed.">
          <AdminForm action={addPost} submitLabel="Publish">
            <Field label="Title"><Input name="title" required placeholder="Laika is walking again" /></Field>
            <Field label="Slug (optional)"><Input name="slug" placeholder="auto-generated from title" /></Field>
            <Field label="Body"><Textarea name="body" placeholder="What happened, in a few lines…" /></Field>
          </AdminForm>
        </Card>

        <Card title="Volunteers" hint="Shown in “Our volunteers” on the homepage.">
          <AdminForm action={addMember} submitLabel="Add volunteer">
            <Field label="Name"><Input name="name" required placeholder="Rifat A." /></Field>
            <Field label="Role"><Input name="role" placeholder="Volunteer" defaultValue="Volunteer" /></Field>
          </AdminForm>

          <div className="mt-5 border-t border-line pt-4">
            <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-wider text-muted">Current ({members.length})</p>
            <ul className="space-y-2">
              {members.map((m) => (
                <li key={m.id} className="flex items-center justify-between rounded-xl border border-line px-3.5 py-2.5">
                  <span><span className="font-semibold">{m.name}</span> <span className="text-sm text-muted">· {m.role}</span></span>
                  <form action={deleteMember}>
                    <input type="hidden" name="id" value={m.id} />
                    <button className="font-mono text-xs font-bold text-ledger-out hover:underline">Remove</button>
                  </form>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}