// Content for the homepage. Edit here, the page maps over these.
// Image paths are relative to /public. Optional fields can be left out:
// the page then drops that element.

export const contact = {
	email: "ginoongflores@gmail.com",
	// Shown in the footer. Add { label, url } to list another link.
	links: [
		{
			label: "LinkedIn",
			url: "https://www.linkedin.com/in/christian-paul-flores/",
		},
	],
};

// Hero, next to the photo. The first line is bold.
export const now = [
	"Web Specialist, Evalics",
	"IT Instructor, Xavier University",
	"Weekdays, 9am to 5pm PHT",
	"Some evenings, 8pm to 12am",
];

export const tools = [
	"React",
	"TypeScript",
	"Next.js",
	"Astro",
	"Tailwind CSS",
	"Supabase",
	"Technical SEO",
	"n8n automation",
	"AI workflows",
	"Google Analytics",
	"Microsoft Clarity",
];

export const services = [
	{
		title: "Websites",
		desc: "For small businesses. Visitors quickly see what you offer and how to contact you.",
	},
	{
		title: "Web apps",
		desc: "For ideas that need more than pages, like accounts, listings or bookings. Web apps built full-stack.",
	},
	{
		title: "SEO cleanup",
		desc: "For businesses with an existing site or blog. Search engines can read the right pages, and weak or inaccurate content gets fixed.",
	},
	{
		title: "Workflow automation",
		desc: "For small teams repeating manual tasks. Built with n8n and AI so the routine work runs on its own.",
	},
];

// Optional on caseStudy and on each project: stat { value, label }.
export const work = {
	caseStudy: {
		label: "Case study · 2025 to now",
		title: "Evalics website",
		problem:
			"An AI automation consultancy needed an English and German site and blog, then a cleanup of its technical SEO and inaccurate posts.",
		role: "I led development in React and TypeScript, directing AI coding tools. I added release checks, fixed sitemap and indexing issues, and corrected published articles, working alongside the owner and other contributors.",
		link: { label: "Visit evalics.com", url: "https://evalics.com" },
		img: "/img/projects/evalics-website.png",
		alt: "Evalics website homepage",
	},
	// Optional per project: img with alt, link { label, url }, or page.
	// page opens a pop-up. Its files live in /img/concepts, each with a
	// "-phone" version. Sizes are [width, height] in pixels.
	projects: [
		{
			label: "Concept · 2026",
			title: "Aircon shop website",
			desc: "A website idea for an aircon shop. A room size guide helps buyers choose a unit and writes their Messenger enquiry, next to a side-by-side brand comparison.",
			img: "/img/projects/aircon-room-size-guide.webp",
			alt: "Room size guide that matches a room's floor area to an aircon size",
			page: {
				shots: [
					{
						file: "aircon-1",
						size: [2000, 7878],
						phoneSize: [780, 12008],
						alt: "Top half of the page. A form takes the room's length and width and suggests an aircon size, here 1 HP for 12 square metres. Below are the full size guide, four aircons to pick from and a side by side comparison of two brands.",
					},
					{
						file: "aircon-2",
						size: [2000, 5224],
						phoneSize: [780, 7266],
						alt: "Bottom half of the page. A box for a known model code, help with installation, delivery and payment, what an installed price includes, a Messenger enquiry written from the buyer's answers, and common questions.",
					},
				],
			},
		},
		{
			label: "Concept · 2026",
			title: "Salon and spa website",
			desc: "A website idea for a salon and spa. Pick a service, then see which branch and floor to ask. Built in a standard version and a scroll-animated one.",
			img: "/img/projects/salon-home.webp",
			alt: "Dark salon homepage with a manicured hand and the headline One hand. Every look.",
			page: {
				scenes: {
					file: "salon-scenes",
					size: [1500, 1050],
					phoneSize: [780, 1440],
					alt: "Silent recording of the page being scrolled. One hand changes through five nail colours, then a close-up of lashes and one of wavy brown hair, each with its list of services.",
				},
				shots: [
					{
						file: "salon-1",
						size: [2000, 3430],
						phoneSize: [780, 3076],
						alt: "Rest of the page. Two sample branches with their floors, then a sentence to fill in: I would like volume lash extensions at Branch A. The answer says second floor, beauty services desk.",
					},
				],
			},
		},
		{
			label: "Own product · 2026",
			title: "Runners Encounter",
			desc: "Helps runners in the Philippines find running partners. I co-founded it and built it full-stack with Next.js, TypeScript, Tailwind CSS and Supabase. Contact details show only after the host accepts a runner.",
			link: {
				label: "Visit runnersencounter.app",
				url: "https://runnersencounter.app",
			},
			img: "/img/projects/runners-encounter-run-feed.webp",
			alt: "Run feed on a phone, listing two 5 km runs with a Request to Join button",
		},
	],
	automations: [
		{
			label: "Automation · details kept private",
			title: "Short video workflow",
			desc: "An AI-assisted workflow that takes most of the manual work out of producing short videos.",
		},
		{
			label: "Automation · details kept private",
			title: "Automatic blog posts",
			desc: "An n8n workflow that creates blog posts automatically.",
		},
	],
};

// Optional: quote { text, name }.
export const proof = {
	numbers: [
		{ value: "80+", label: "students taught" },
		{ value: "16+", label: "workshops led, with 80+ participants" },
		{ value: "6+", label: "tech events" },
	],
	achievements: [
		{
			title: "GitHub Campus Expert",
			desc: "2023 to 2025. One of 150+ worldwide.",
		},
		{
			title: "CodeFest 2023",
			desc: "Local and Cluster Champion, National Finalist.",
		},
		{
			title: "Plastic 3R Hacks PH, Finalist",
			desc: "Hackathon by UN-Habitat Philippines, with OroKalimpyo.",
		},
	],
};

// Optional: timeline, one sentence shown under the intro.
export const buildProcess = {
	intro:
		"Websites, apps and automations all follow the same five steps. AI tools speed up each one, and I stay responsible for what ships.",
	steps: [
		{
			title: "Plan",
			desc: "We start by brainstorming with AI: your business, your customers, and what the site or app has to do.",
		},
		{
			title: "Design",
			desc: "We agree on one concept and the content before anything gets built.",
		},
		{
			title: "Build",
			desc: "I build it with AI coding tools, front end to back end, and review the result.",
		},
		{
			title: "Test",
			desc: "It gets checked on phone and desktop before it goes live.",
		},
		{
			title: "Improve",
			desc: "After launch, I keep fixing and improving it as real people use it.",
		},
	],
};

export const experience = [
	{ title: "Web Specialist, Evalics", period: "Jul 2025 to now" },
	{ title: "IT Instructor, Xavier University", period: "Jan 2025 to now" },
	{
		title: "Technical Project Coordinator, Shredder",
		period: "Nov 2024 to Apr 2025",
	},
];
