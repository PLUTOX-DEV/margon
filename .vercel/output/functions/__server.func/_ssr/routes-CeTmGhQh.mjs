import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Menu, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CeTmGhQh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var X_URL = "https://x.com/Morgan_marvi";
var TG_URL = "https://t.me/ShadowSyndicate00";
var ticker = [
	"Alpha Academy",
	"KOL",
	"Community builder",
	"Shadow Syndicate",
	"Entering DeFi",
	"AI prompt engineer",
	"Attention to traction"
];
var crafts = [
	{
		id: "community",
		index: "01",
		title: "Community rooms",
		body: "Telegram first. Roles, rituals, and a room that is still talking after launch week. Shadow Syndicate is the frequency."
	},
	{
		id: "kol",
		index: "02",
		title: "KOL & narrative",
		body: "Posts with a point of view. Not a pasted shill — a voice a project can stand next to. Attention, then traction."
	},
	{
		id: "academy",
		index: "03",
		title: "Alpha Academy",
		body: "The house I own. Signal over noise. A room for people learning the game in public instead of lurking it."
	},
	{
		id: "prompts",
		index: "04",
		title: "Prompt craft",
		body: "AI prompt engineering for campaign voice, character, and content you can run twice. The machine should sound like the brand."
	}
];
var needs = [
	"Community",
	"KOL",
	"Prompts",
	"Academy"
];
var chapters = [
	{
		id: "academy",
		index: "01",
		title: "Alpha Academy",
		role: "Owner",
		summary: "The long game. An academy for operators who want the playbook: how a community is built, how a narrative holds, and how attention actually compounds.",
		points: [
			"House voice and a standard for what gets posted",
			"Operators in the room, not spectators in the replies",
			"Built to outlast a single candle"
		]
	},
	{
		id: "xverse",
		index: "02",
		title: "Xverse",
		role: "Co-founder",
		summary: "Publicly stepped in as co-founder of Xverse — a push to empower communities, amplify projects, and put real visibility back into Web3.",
		points: [
			"Community at the center, not as an afterthought",
			"Amplification with a point of view",
			"Built beside @xverse_oficial"
		]
	},
	{
		id: "syndicate",
		index: "03",
		title: "Shadow Syndicate",
		role: "Telegram",
		summary: "The room behind the timeline. Collabs, calls, and the people who actually show up. This is the door.",
		points: [
			"t.me/ShadowSyndicate00",
			"Less broadcast, more table",
			"Where a serious builder starts the conversation"
		]
	},
	{
		id: "field",
		index: "04",
		title: "Field work",
		role: "Community lead",
		summary: "For products that already have a pulse. Stand up the Telegram, bring people who talk back, and keep the story tight while it tries to scale.",
		points: [
			"TG setup and a daily pulse",
			"Narrative that matches what is actually shipping",
			"Retention over a one-day raid"
		]
	}
];
function useReveal() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				el.classList.add("in");
				io.disconnect();
			}
		}, { threshold: .16 });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return ref;
}
function Cursor() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el || !window.matchMedia("(pointer: fine)").matches) return;
		document.documentElement.classList.add("has-cursor");
		const move = (event) => {
			el.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
			const target = event.target;
			const hot = target instanceof Element && Boolean(target.closest("a, button, input, textarea"));
			el.classList.toggle("hot", hot);
		};
		window.addEventListener("pointermove", move);
		return () => {
			window.removeEventListener("pointermove", move);
			document.documentElement.classList.remove("has-cursor");
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "cursor-ring",
		"aria-hidden": "true"
	});
}
function Portfolio() {
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [chapterId, setChapterId] = (0, import_react.useState)("academy");
	const [need, setNeed] = (0, import_react.useState)("Community");
	const [project, setProject] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("");
	const craftRef = useReveal();
	const chapterRef = useReveal();
	const briefRef = useReveal();
	const quoteRef = useReveal();
	const chapter = chapters.find((item) => item.id === chapterId) ?? chapters[0];
	const brief = (0, import_react.useMemo)(() => {
		return [
			`Morgan — collab`,
			`Project: ${project.trim() || "untitled"}`,
			`Need: ${need}`,
			note.trim() ? `Note: ${note.trim()}` : "Note: let's talk scope."
		].join("\n");
	}, [
		need,
		note,
		project
	]);
	(0, import_react.useEffect)(() => {
		const onScroll = () => {
			const root = document.documentElement;
			const max = root.scrollHeight - root.clientHeight;
			const progress = max > 0 ? root.scrollTop / max : 0;
			root.style.setProperty("--scroll", String(progress));
			setScrolled(root.scrollTop > 12);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = menu ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [menu]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") setMenu(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const go = (id) => {
		setMenu(false);
		document.getElementById(id)?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	const copyBrief = async () => {
		try {
			await navigator.clipboard.writeText(`${brief}\n\n${X_URL}`);
			setStatus("Brief copied. Paste it in the chat.");
		} catch {
			setStatus("Copy blocked in this view — the brief is on screen. Screenshot it or select it.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "progress",
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grain",
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: scrolled ? "nav-bar scrolled" : "nav-bar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "brand-lockup",
					type: "button",
					onClick: () => go("top"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "brand-mark",
						src: "/media/portrait.jpg",
						alt: "",
						width: 400,
						height: 400
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "brand-name",
						children: "MORGAN"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "nav-links",
					"aria-label": "Primary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#craft",
							onClick: (event) => {
								event.preventDefault();
								go("craft");
							},
							children: "Craft"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#chapters",
							onClick: (event) => {
								event.preventDefault();
								go("chapters");
							},
							children: "Chapters"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#still",
							onClick: (event) => {
								event.preventDefault();
								go("still");
							},
							children: "Still"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#brief",
							onClick: (event) => {
								event.preventDefault();
								go("brief");
							},
							children: "Collab"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "nav-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "ghost-btn",
						href: X_URL,
						target: "_blank",
						rel: "noreferrer",
						children: "X"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn menu-toggle",
						type: "button",
						"aria-expanded": menu,
						"aria-label": menu ? "Close menu" : "Open menu",
						onClick: () => setMenu((open) => !open),
						children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 })
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: menu ? "menu open" : "menu",
			"aria-hidden": !menu,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-btn menu-close",
					type: "button",
					"aria-label": "Close menu",
					onClick: () => setMenu(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "menu-link",
					type: "button",
					onClick: () => go("craft"),
					children: "Craft"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "menu-link",
					type: "button",
					onClick: () => go("chapters"),
					children: "Chapters"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "menu-link",
					type: "button",
					onClick: () => go("still"),
					children: "Still"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "menu-link",
					type: "button",
					onClick: () => go("brief"),
					children: "Collab"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "menu-link",
					href: TG_URL,
					target: "_blank",
					rel: "noreferrer",
					children: "Telegram"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "top",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero",
					"aria-label": "Intro",
					onPointerMove: (event) => {
						const rect = event.currentTarget.getBoundingClientRect();
						event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
						event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hero-spot",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pool",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "kicker",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "pulse",
									"aria-hidden": "true"
								}), "Open for collabs"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "wordmark",
								children: ["MORGAN".split("").map((letter, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "letter",
									style: { animationDelay: `${80 + index * 70}ms` },
									children: letter
								}, letter)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sheen",
									"aria-hidden": "true"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lede",
								children: "Alpha Academy owner. KOL. Community builder. I turn attention into a room people stay in — narrative, Telegram, and a voice that does not sound like a brief."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cta-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "solid-btn",
									href: TG_URL,
									target: "_blank",
									rel: "noreferrer",
									children: "Shadow Syndicate"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "ghost-btn",
									href: "#brief",
									onClick: (event) => {
										event.preventDefault();
										go("brief");
									},
									children: "Draft a collab"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "meta-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "KOL" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Community" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entering DeFi" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prompt engineer" })
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pfp-stage",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "orbit",
								viewBox: "0 0 100 100",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: "50",
									r: "48.5"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								className: "pfp",
								src: "/media/portrait.jpg",
								alt: "Morgan in a black leather jacket, studio portrait",
								width: 400,
								height: 400
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "orbit-note",
							children: "Fig. 01 — leather, light, no noise"
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ticker",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "ticker-track",
						children: [0, 1].map((copy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "ticker-group",
							children: ticker.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [item, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dot" })] }, `${copy}-${item}`))
						}, copy))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "craft",
					className: "section reveal",
					ref: craftRef,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-index",
							children: "01 — What I do in the space"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Four ways the work actually moves." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "craft-grid",
						children: crafts.map((craft) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "craft-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "craft-top",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: craft.index }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MORGAN" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: craft.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: craft.body })
							]
						}, craft.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "chapters",
					className: "section reveal",
					ref: chapterRef,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-index",
							children: "02 — Chapters"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The rooms, the house, the field." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "chapters",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "chapter-list",
							role: "tablist",
							"aria-label": "Chapters",
							children: chapters.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "chapter-tab",
								type: "button",
								role: "tab",
								id: `tab-${item.id}`,
								"aria-selected": item.id === chapter.id,
								"aria-controls": "chapter-panel",
								onClick: () => setChapterId(item.id),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.index }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.role })
								]
							}, item.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "chapter-panel",
							id: "chapter-panel",
							role: "tabpanel",
							"aria-labelledby": `tab-${chapter.id}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ghost-index",
									"aria-hidden": "true",
									children: chapter.index
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "role-tag",
									children: chapter.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: chapter.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "lede flush",
									children: chapter.summary
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "points",
									children: chapter.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: point }, point))
								})
							]
						}, chapter.id)]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "still",
					className: "banner-wrap reveal",
					ref: quoteRef,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "banner-frame",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								className: "banner-still",
								src: "/media/banner.jpg",
								alt: "Campaign still: MORGAN in white light, figure against concrete",
								width: 1500,
								height: 502
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "banner-cap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Campaign still" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Black. Leather. One name." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "quote",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "“It’s been a while, but I’m back. Time to build again.”" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { children: "Morgan · on the timeline" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "brief",
					className: "section reveal",
					ref: briefRef,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-index",
							children: "03 — Collab"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Tell me the project. I’ll meet you in the room." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "brief-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (event) => {
								event.preventDefault();
								copyBrief();
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "field-label",
									htmlFor: "project",
									children: "Project"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "project",
									className: "field",
									value: project,
									placeholder: "Name it",
									maxLength: 80,
									onChange: (event) => setProject(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "field-label",
									children: "Need"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pills",
									role: "group",
									"aria-label": "What you need",
									children: needs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "pill",
										type: "button",
										"data-on": item === need,
										"aria-pressed": item === need,
										onClick: () => setNeed(item),
										children: item
									}, item))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "field-label",
									htmlFor: "note",
									children: "One line"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "note",
									className: "field",
									rows: 3,
									value: note,
									maxLength: 240,
									placeholder: "What should move this week?",
									onChange: (event) => setNote(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-actions",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "solid-btn",
											type: "submit",
											children: "Copy brief"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "ghost-btn",
											href: TG_URL,
											target: "_blank",
											rel: "noreferrer",
											children: "Open Telegram"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "ghost-btn",
											href: `https://x.com/intent/post?text=${encodeURIComponent(`@Morgan_marvi\n${brief}`)}`,
											target: "_blank",
											rel: "noreferrer",
											children: "Post on X"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "copied",
									role: "status",
									children: status
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "wire",
							"aria-live": "polite",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "role-tag",
								children: "Live wire"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: brief })]
						})]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "site-footer",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MORGAN · Alpha Academy" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Narratives, not financial advice." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: X_URL,
					target: "_blank",
					rel: "noreferrer",
					children: "@Morgan_marvi"
				})
			]
		})
	] });
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portfolio, {});
}
//#endregion
export { Home as component };
