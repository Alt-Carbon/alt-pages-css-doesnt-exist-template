// The only script on the site. It adds what changes without a rebuild, as plain list items:
// posts from Medium or Substack (the site's posts sync, /writing/elsewhere.json) into Writing, in
// date order with the site's own pieces; and the Goodreads shelf (/reading/view.json) into Reading:
// up to five books being read now, then the ten latest read.
import { day, esc, loadPosts, visible, WHERE } from "./posts";

type Book = { title: string; author: string; url: string; readAt?: string | null };
type View = { sample?: boolean; profile?: { url?: string } | null; reading: Book[]; read: Book[] };

const live = JSON.parse(document.getElementById("live")?.textContent || "{}") as { hide: string[]; writing: boolean; reading: boolean };
const link = (url: string, text: string) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;

async function writing() {
  const list = document.getElementById("writing");
  const view = list && (await loadPosts());
  if (!list || !view) return;
  for (const p of visible(view, live.hide || [])) {
    const li = document.createElement("li");
    li.dataset.date = (p.date || "").slice(0, 10);
    li.innerHTML = `${link(p.url, p.title)} (${WHERE[p.source]}${p.date ? `, ${day(p.date)}` : ""})`;
    // Newest first, among the pieces already there.
    const after = [...list.children].find((x) => ((x as HTMLElement).dataset.date || "") < li.dataset.date!);
    list.insertBefore(li, after || null);
  }
}

async function reading() {
  const list = document.getElementById("reading");
  if (!list) return;
  let view: View | null = null;
  try {
    const r = await fetch("/reading/view.json", { headers: { accept: "application/json" } });
    if (r.ok) view = (await r.json()) as View;
  } catch { /* offline */ }
  if (!view) { list.innerHTML = "<li>The shelf couldn’t be loaded.</li>"; return; }
  const book = (b: Book, now = false) => `<li>${now ? "Reading now: " : ""}<i>${link(b.url, b.title)}</i> by ${esc(b.author)}</li>`;
  list.innerHTML = [...view.reading.slice(0, 5).map((b) => book(b, true)), ...view.read.slice(0, 10).map((b) => book(b))].join("") || "<li>No books yet.</li>";
  if (view.profile?.url) list.insertAdjacentHTML("afterend", `<p>${link(view.profile.url, "All my books on Goodreads")}</p>`);
}

if (live.writing) writing();
if (live.reading) reading();
