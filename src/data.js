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
		desc: "A site for your small business that shows people what you offer and how to reach you.",
	},
	{
		title: "Web apps",
		desc: "For ideas that need more than pages, like accounts, listings or bookings. I build the front end and the back end.",
	},
	{
		title: "SEO cleanup",
		desc: "If you already have a site or blog, I fix what stops search engines from reading it and correct weak or inaccurate pages.",
	},
	{
		title: "Workflow automation",
		desc: "I use n8n and AI to run the tasks your team keeps doing by hand.",
	},
];

// Optional on caseStudy and on each project: stat { value, label }.
export const work = {
	caseStudy: {
		label: "Case study · 2025 to now",
		title: "Evalics website",
		problem:
			"Evalics is an agency that automates repetitive work and builds websites and apps. My first project there was the agency's own website, in English and German, with a blog meant to bring in readers from search.",
		role: "I led development in React and TypeScript, directing AI coding tools and working alongside the owner. I worked on the SEO, fixed sitemap and indexing issues, added automatic checks before each release, and corrected blog posts when we spotted mistakes.",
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
			desc: "A website idea for an aircon shop. Buyers enter their room size, compare brands side by side, and get a Messenger enquiry written for them.",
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
			desc: "A website idea for a salon and spa. Visitors pick a service and see which branch and floor to go to. Built with scroll animation.",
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
			label: "Concept · 2026",
			title: "Restaurant website",
			desc: "A website idea for a restaurant. Guests pick a dish to see where in the country it comes from, browse the full menu, and ask for a table.",
			img: "/img/projects/restaurant-home.webp",
			alt: "Restaurant homepage with the headline Home cooking, plated for sharing, next to a bowl of beef noodle soup on a dark wooden table",
			page: {
				shots: [
					{
						file: "restaurant-1",
						size: [2000, 6451],
						phoneSize: [780, 11054],
						alt: "Top half of the page. A map of the Philippines in colored facets marks six places, with seven dishes to pick from and lechon from Cebu open. Below are the menu with fourteen regional dishes, the dining room, and how dinner goes in five steps.",
					},
					{
						file: "restaurant-2",
						size: [2000, 7082],
						phoneSize: [780, 13062],
						alt: "Bottom half of the page. What to expect on a visit, tables for families and groups, two kitchen stories, a form to ask for a table, common questions, a drawn street map, and a second branch outside town.",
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
		"I follow the same five steps for websites, apps and automations, and I use AI tools to speed up each one.",
	steps: [
		{
			title: "Plan",
			desc: "We start with your business, your customers and what the site or app has to do, and brainstorm ideas with AI.",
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
			desc: "I check it on phone and desktop before it goes live.",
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
