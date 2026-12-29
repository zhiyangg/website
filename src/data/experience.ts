import type { ImageMetadata } from "astro";
import type { PinId } from "./locations";
import amdIcon from "../assets/logos/amd-icon.png";
import scotiabankIcon from "../assets/logos/scotiabank-icon.png";

export type Experience = {
	id: PinId;
	title: string;
	company: string;
	date: string;
	summary: string;
	technologies: string[];
	logo: ImageMetadata;
	companyLink: string;
};

// The header, page description, structured data and current map pin read from
// this, so a job change is made here. (public/og.jpg is an image: redo it by hand.)
export const current: Experience & { focus: string } = {
	id: "amd-sde2",
	title: "Software Development Engineer 2",
	company: "AMD",
	date: "June 2026 - Present",
	summary:
		"Builds and maintains test automation for AMD GPU driver validation, expanding coverage across new hardware platforms.",
	technologies: ["C++", "Python", "PowerShell"],
	// Finishes the page description: "…, working on <focus>."
	focus: "GPU driver validation and automation",
	logo: amdIcon,
	companyLink: "https://www.amd.com",
};

export const previous: Experience[] = [
	{
		id: "scotiabank",
		title: "Global Wholesale Operations Research Student",
		company: "Scotiabank",
		date: "Sep 2025 - Apr 2026",
		summary:
			"Built a cash break triage platform using Kafka for real-time ingestion and Gemini AI to classify discrepancies and generate recommended actions. Analysts review and act on structured outputs rather than investigate from scratch.",
		technologies: ["Kafka", "Node.js", "Gemini AI", "MongoDB", "React", "Docker"],
		logo: scotiabankIcon,
		companyLink: "https://www.scotiabank.com/ca/en/",
	},
	{
		id: "amd-intern",
		title: "GPU Graphics Driver Validation & Debug Engineer Intern",
		company: "AMD",
		date: "May 2024 - Aug 2025",
		summary:
			"Validated AMD GPU drivers against pre-release Windows builds and triaged incoming driver bugs by bisecting commit history to isolate regression points. Routed confirmed issues to downstream driver teams with structured reproduction packages.",
		technologies: ["C++", "Python", "Regression Testing", "PowerShell"],
		logo: amdIcon,
		companyLink: "https://www.amd.com",
	},
];
