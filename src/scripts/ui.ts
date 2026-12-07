// Small UI behaviour: open/closed status (Kyiv time, schedule B-F005), mobile menu, sticky call bar and station sheet.

// ----- status «Відчинено до … / Зачинено» -----
const hours: Record<number, [number, number] | null> = { 0: null, 1: [10, 19], 2: [10, 19], 3: [10, 19], 4: [10, 19], 5: [10, 19], 6: [10, 15] };
const dayIndex: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function kyivNow(): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  return { day: dayIndex[get("weekday")] ?? 1, minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
}

function statusText(): { open: boolean; text: string } {
  const { day, minutes } = kyivNow();
  const today = hours[day];
  if (today && minutes >= today[0] * 60 && minutes < today[1] * 60) return { open: true, text: `Відчинено до ${today[1]}:00` };
  if (today && minutes < today[0] * 60) return { open: false, text: `Зачинено, відкриємось о ${today[0]}:00` };
  const next = (day + 1) % 7;
  if (hours[next]) return { open: false, text: `Зачинено, відкриємось завтра о 10:00` };
  return { open: false, text: "Зачинено, відкриємось у понеділок о 10:00" };
}

function paintStatus() {
  const s = statusText();
  document.querySelectorAll<HTMLElement>("[data-status]").forEach((el) => {
    el.classList.toggle("is-open", s.open);
    el.classList.toggle("is-closed", !s.open);
    const t = el.querySelector(".status__text");
    if (t) t.textContent = s.text;
  });
}
paintStatus();
window.setInterval(paintStatus, 60_000);

// ----- mobile menu (<details>): close after choosing an anchor or on Escape -----
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

// ----- sticky call bar: shown once the hero call buttons have left the screen -----
const bar = document.querySelector<HTMLElement>("[data-bar]");
const heroCalls = document.querySelector("[data-hero-calls]");
if (bar && heroCalls && "IntersectionObserver" in window) {
  bar.inert = true;
  const io = new IntersectionObserver(([entry]) => {
    const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", show);
    bar.inert = !show;
  });
  io.observe(heroCalls);
}

// ----- station sheet (<dialog>): Esc and «Закрити» close natively/explicitly, tap outside closes, focus returns -----
const sheet = document.querySelector<HTMLDialogElement>("#sto-sheet");
const opener = document.querySelector<HTMLAnchorElement>("[data-sheet-open]");
if (sheet && opener && typeof sheet.showModal === "function") {
  opener.addEventListener("click", (e) => { e.preventDefault(); sheet.showModal(); });
  sheet.querySelector("[data-sheet-close]")?.addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => opener.focus());
}
