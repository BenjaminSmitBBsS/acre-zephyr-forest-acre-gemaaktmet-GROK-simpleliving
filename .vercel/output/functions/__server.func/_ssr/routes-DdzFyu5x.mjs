import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DdzFyu5x.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var points = [
	{
		n: "01",
		title: "Te veel tegelijk",
		text: "Je agenda is vol, maar het voelt niet als jouw werk. We schrappen eerst, voordat we iets nieuws toevoegen."
	},
	{
		n: "02",
		title: "Alleen beslissen",
		text: "Tarief, opdracht of richting: je hoeft dat niet in je eentje rond te krijgen. Ik help je de keuze scherp te zien."
	},
	{
		n: "03",
		title: "Op jouw tempo",
		text: "Geen vast programma en geen huiswerkmap. Een gesprek wanneer het nodig is, en stoppen als het helder is."
	}
];
var steps = [
	{
		n: "1",
		title: "Kennismaken",
		text: "Dertig minuten, vrijblijvend. We kijken of het klikt en of ik je kan helpen."
	},
	{
		n: "2",
		title: "Helder krijgen",
		text: "Een paar gesprekken over wat speelt. Je neemt één concrete stap mee, geen lijst."
	},
	{
		n: "3",
		title: "Bijsturen",
		text: "Je probeert het uit. Daarna kijken we wat werkt en wat je loslaat."
	}
];
var questions = [
	{
		q: "Is dit therapie?",
		a: "Nee. Ik coach op je werk als zelfstandige. Voor psychische klachten verwijs ik je door."
	},
	{
		q: "Hoe lang duurt het?",
		a: "Meestal drie tot zes gesprekken. Soms is één gesprek genoeg."
	},
	{
		q: "Wat kost het?",
		a: "€145 per gesprek van een uur. De kennismaking is gratis."
	}
];
function Home() {
	const [notice, setNotice] = (0, import_react.useState)("");
	function onSubmit(event) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const naam = String(data.get("naam") ?? "").trim();
		const email = String(data.get("email") ?? "").trim();
		const bericht = String(data.get("bericht") ?? "").trim();
		const subject = encodeURIComponent("Kennismaking");
		const body = encodeURIComponent(`Naam: ${naam}\nE-mail: ${email}\n\n${bericht}`);
		window.location.href = `mailto:hallo@sannekeizer.nl?subject=${subject}&body=${body}`;
		setNotice(`Dank je, ${naam}. Je mailprogramma opent zo. Gebeurt er niets, mail dan zelf naar hallo@sannekeizer.nl.`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#inhoud",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-sheet focus:px-4 focus:py-2",
				children: "Naar inhoud"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#top",
							className: "font-serif text-xl tracking-tight",
							children: "Sanne Keizer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": "Pagina",
							className: "order-3 flex w-full flex-wrap gap-x-5 gap-y-2 md:order-none md:w-auto md:flex-1 md:justify-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#voor-wie",
									className: "text-sm text-muted hover:text-ink",
									children: "Voor wie"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#werkwijze",
									className: "text-sm text-muted hover:text-ink",
									children: "Werkwijze"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#vragen",
									className: "text-sm text-muted hover:text-ink",
									children: "Vragen"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#contact",
									className: "text-sm text-muted hover:text-ink",
									children: "Contact"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "ml-auto inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-accent-ink hover:bg-accent-deep",
							children: "Kennismaken"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "inhoud",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "top",
						className: "mx-auto grid max-w-5xl gap-12 px-5 pt-16 pb-20 md:grid-cols-[1.3fr_0.7fr] md:pt-24 md:pb-28",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium tracking-wide text-accent",
								children: "ZZP-coach"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-4 max-w-xl font-serif text-4xl leading-display text-balance sm:text-5xl",
								children: "Meer rust in je praktijk, zonder jezelf kleiner te maken."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-lg text-lg text-pretty text-muted",
								children: "Ik begeleid zelfstandigen die vastlopen in tempo, klanten of keuzes. Kort en concreet, tot je weer weet wat je wilt doen — en wat niet."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#contact",
									className: "inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 font-medium text-accent-ink hover:bg-accent-deep",
									children: "Plan een kennismaking"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#werkwijze",
									className: "inline-flex h-12 items-center justify-center rounded-full border border-line bg-sheet px-6 hover:border-ink",
									children: "Zo werk ik"
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "self-end rounded-card border border-line bg-sheet p-7",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-2xl leading-snug text-balance",
								children: "Een gesprek van een uur. Online of in Utrecht."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-6 space-y-4 border-t border-line pt-6 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted",
											children: "Kennismaking"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "vrijblijvend" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted",
											children: "Gesprek"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "€145" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted",
											children: "Antwoord"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "binnen twee werkdagen" })]
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "voor-wie",
						className: "scroll-mt-24 border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-5 py-20 md:py-28",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-accent",
									children: "Voor wie en hoe ik werk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 max-w-md font-serif text-3xl leading-tight text-balance sm:text-4xl",
									children: "Drie dingen die meestal spelen."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-12",
									children: points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "grid gap-3 border-t border-line py-8 sm:grid-cols-[5rem_1fr] sm:gap-8",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-serif text-2xl text-accent",
											children: point.n
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-serif text-2xl",
											children: point.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 max-w-xl text-pretty text-muted",
											children: point.text
										})] })]
									}, point.n))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "werkwijze",
						className: "scroll-mt-24 border-t border-line bg-sheet",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-5 py-20 md:py-28",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-accent",
									children: "Werkwijze"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl",
									children: "Drie stappen, niet meer."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-12 grid gap-10 md:grid-cols-3",
									children: steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-serif text-4xl text-accent",
											children: step.n
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 font-serif text-2xl",
											children: step.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-pretty text-muted",
											children: step.text
										})
									] }, step.n))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "vragen",
						className: "scroll-mt-24 border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-5 py-20 md:py-28",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-accent",
									children: "Vragen"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-serif text-3xl leading-tight sm:text-4xl",
									children: "Kort antwoord."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "faq mt-10 max-w-2xl border-t border-line",
									children: questions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
										className: "group border-b border-line",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
											className: "flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 font-medium",
											children: item.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "pb-5 text-pretty text-muted",
											children: item.a
										})]
									}, item.q))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "contact",
						className: "scroll-mt-24 border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-5xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-accent",
									children: "Contact"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl",
									children: "Schrijf waar je mee zit."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-md text-pretty text-muted",
									children: "Ik lees op dinsdag tot en met vrijdag en antwoord binnen twee werkdagen."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", {
									className: "mt-8 space-y-1 not-italic",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium",
											children: "Sanne Keizer"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "underline decoration-line underline-offset-4 hover:decoration-accent",
											href: "mailto:hallo@sannekeizer.nl",
											children: "hallo@sannekeizer.nl"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted",
											children: "Utrecht en online"
										})
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit,
								className: "space-y-4 rounded-card border border-line bg-sheet p-6 sm:p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "naam",
										className: "text-sm font-medium",
										children: "Naam"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "naam",
										name: "naam",
										required: true,
										autoComplete: "name",
										className: "mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "email",
										className: "text-sm font-medium",
										children: "E-mail"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "email",
										name: "email",
										type: "email",
										required: true,
										autoComplete: "email",
										className: "mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "bericht",
										className: "text-sm font-medium",
										children: "Bericht"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										id: "bericht",
										name: "bericht",
										required: true,
										rows: 5,
										className: "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "inline-flex h-12 w-full items-center justify-center rounded-full bg-accent font-medium text-accent-ink hover:bg-accent-deep sm:w-auto sm:px-6",
										children: "Verstuur"
									}),
									notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "status",
										className: "text-sm text-pretty text-muted",
										children: notice
									}) : null
								]
							})]
						})
					})
				]
			})
		]
	});
}
export { Home as component };
