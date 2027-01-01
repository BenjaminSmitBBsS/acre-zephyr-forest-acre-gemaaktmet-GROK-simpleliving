import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

const points = [
  {
    n: "01",
    title: "Te veel tegelijk",
    text: "Je agenda is vol, maar het voelt niet als jouw werk. We schrappen eerst, voordat we iets nieuws toevoegen.",
  },
  {
    n: "02",
    title: "Alleen beslissen",
    text: "Tarief, opdracht of richting: je hoeft dat niet in je eentje rond te krijgen. Ik help je de keuze scherp te zien.",
  },
  {
    n: "03",
    title: "Op jouw tempo",
    text: "Geen vast programma en geen huiswerkmap. Een gesprek wanneer het nodig is, en stoppen als het helder is.",
  },
];

const steps = [
  {
    n: "1",
    title: "Kennismaken",
    text: "Dertig minuten, vrijblijvend. We kijken of het klikt en of ik je kan helpen.",
  },
  {
    n: "2",
    title: "Helder krijgen",
    text: "Een paar gesprekken over wat speelt. Je neemt één concrete stap mee, geen lijst.",
  },
  {
    n: "3",
    title: "Bijsturen",
    text: "Je probeert het uit. Daarna kijken we wat werkt en wat je loslaat.",
  },
];

const questions = [
  {
    q: "Is dit therapie?",
    a: "Nee. Ik coach op je werk als zelfstandige. Voor psychische klachten verwijs ik je door.",
  },
  {
    q: "Hoe lang duurt het?",
    a: "Meestal drie tot zes gesprekken. Soms is één gesprek genoeg.",
  },
  {
    q: "Wat kost het?",
    a: "€145 per gesprek van een uur. De kennismaking is gratis.",
  },
];

function Home() {
  const [notice, setNotice] = useState("");

  async function saveFile(path: string, name: string) {
    const response = await fetch(path);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const naam = String(data.get("naam") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const bericht = String(data.get("bericht") ?? "").trim();
    const subject = encodeURIComponent("Kennismaking");
    const body = encodeURIComponent(`Naam: ${naam}\nE-mail: ${email}\n\n${bericht}`);
    window.location.href = `mailto:hallo@sannekeizer.nl?subject=${subject}&body=${body}`;
    setNotice(
      `Dank je, ${naam}. Je mailprogramma opent zo. Gebeurt er niets, mail dan zelf naar hallo@sannekeizer.nl.`,
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-sheet focus:px-4 focus:py-2"
      >
        Naar inhoud
      </a>

      <div className="bg-accent text-accent-ink">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3 text-sm">
          <span className="font-medium">Download de bestanden:</span>
          <button type="button" className="underline" onClick={() => saveFile("/bestanden/index.html", "index.html")}>
            index.html
          </button>
          <button type="button" className="underline" onClick={() => saveFile("/bestanden/styles.css", "styles.css")}>
            styles.css
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
          <a href="#top" className="font-serif text-xl tracking-tight">
            Sanne Keizer
          </a>
          <nav
            aria-label="Pagina"
            className="order-3 flex w-full flex-wrap gap-x-5 gap-y-2 md:order-none md:w-auto md:flex-1 md:justify-center"
          >
            <a href="#voor-wie" className="text-sm text-muted hover:text-ink">
              Voor wie
            </a>
            <a href="#werkwijze" className="text-sm text-muted hover:text-ink">
              Werkwijze
            </a>
            <a href="#vragen" className="text-sm text-muted hover:text-ink">
              Vragen
            </a>
            <a href="#contact" className="text-sm text-muted hover:text-ink">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="ml-auto inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-accent-ink hover:bg-accent-deep"
          >
            Kennismaken
          </a>
        </div>
      </header>

      <main id="inhoud">
        <section id="top" className="mx-auto grid max-w-5xl gap-12 px-5 pt-16 pb-20 md:grid-cols-[1.3fr_0.7fr] md:pt-24 md:pb-28">
          <div>
            <p className="text-sm font-medium tracking-wide text-accent">ZZP-coach</p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl leading-display text-balance sm:text-5xl">
              Meer rust in je praktijk, zonder jezelf kleiner te maken.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-pretty text-muted">
              Ik begeleid zelfstandigen die vastlopen in tempo, klanten of keuzes. Kort en concreet, tot je weer weet wat je wilt doen — en wat niet.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 font-medium text-accent-ink hover:bg-accent-deep"
              >
                Plan een kennismaking
              </a>
              <a
                href="#werkwijze"
                className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-sheet px-6 hover:border-ink"
              >
                Zo werk ik
              </a>
            </div>
          </div>

          <aside className="self-end rounded-card border border-line bg-sheet p-7">
            <p className="font-serif text-2xl leading-snug text-balance">Een gesprek van een uur. Online of in Utrecht.</p>
            <dl className="mt-6 space-y-4 border-t border-line pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Kennismaking</dt>
                <dd>vrijblijvend</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Gesprek</dt>
                <dd>€145</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Antwoord</dt>
                <dd>binnen twee werkdagen</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section id="voor-wie" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
            <p className="text-sm font-medium text-accent">Voor wie en hoe ik werk</p>
            <h2 className="mt-3 max-w-md font-serif text-3xl leading-tight text-balance sm:text-4xl">
              Drie dingen die meestal spelen.
            </h2>
            <ol className="mt-12">
              {points.map((point) => (
                <li key={point.n} className="grid gap-3 border-t border-line py-8 sm:grid-cols-[5rem_1fr] sm:gap-8">
                  <span className="font-serif text-2xl text-accent">{point.n}</span>
                  <div>
                    <h3 className="font-serif text-2xl">{point.title}</h3>
                    <p className="mt-2 max-w-xl text-pretty text-muted">{point.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="werkwijze" className="scroll-mt-24 border-t border-line bg-sheet">
          <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
            <p className="text-sm font-medium text-accent">Werkwijze</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl">Drie stappen, niet meer.</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.n}>
                  <span className="font-serif text-4xl text-accent">{step.n}</span>
                  <h3 className="mt-4 font-serif text-2xl">{step.title}</h3>
                  <p className="mt-2 text-pretty text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="vragen" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
            <p className="text-sm font-medium text-accent">Vragen</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Kort antwoord.</h2>
            <div className="faq mt-10 max-w-2xl border-t border-line">
              {questions.map((item) => (
                <details key={item.q} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 font-medium">
                    {item.q}
                  </summary>
                  <p className="pb-5 text-pretty text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto grid max-w-5xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="text-sm font-medium text-accent">Contact</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl">
                Schrijf waar je mee zit.
              </h2>
              <p className="mt-4 max-w-md text-pretty text-muted">
                Ik lees op dinsdag tot en met vrijdag en antwoord binnen twee werkdagen.
              </p>
              <address className="mt-8 space-y-1 not-italic">
                <p className="font-medium">Sanne Keizer</p>
                <p>
                  <a className="underline decoration-line underline-offset-4 hover:decoration-accent" href="mailto:hallo@sannekeizer.nl">
                    hallo@sannekeizer.nl
                  </a>
                </p>
                <p className="text-muted">Utrecht en online</p>
              </address>
            </div>

            <form onSubmit={onSubmit} className="space-y-4 rounded-card border border-line bg-sheet p-6 sm:p-8">
              <div>
                <label htmlFor="naam" className="text-sm font-medium">
                  Naam
                </label>
                <input
                  id="naam"
                  name="naam"
                  required
                  autoComplete="name"
                  className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4"
                />
              </div>
              <div>
                <label htmlFor="bericht" className="text-sm font-medium">
                  Bericht
                </label>
                <textarea
                  id="bericht"
                  name="bericht"
                  required
                  rows={5}
                  className="mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-accent font-medium text-accent-ink hover:bg-accent-deep sm:w-auto sm:px-6"
              >
                Verstuur
              </button>
              {notice ? (
                <p role="status" className="text-sm text-pretty text-muted">
                  {notice}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
