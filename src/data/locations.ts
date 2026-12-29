import { current } from "./experience";

// Links a role in experience.ts to its map pin.
export type PinId = "amd-sde2" | "amd-intern" | "scotiabank";

export type OfficeLocation = {
	id: PinId;
	name: string;
	role: string;
	lat: number;
	lng: number;
	current?: boolean;
};

export const locations: OfficeLocation[] = [
	// AMD has two Markham offices; the full-time role and the internship
	// are in different buildings, hence the two nearby pins.
	{
		id: current.id,
		name: "AMD — Markham",
		role: current.title,
		lat: 43.8349051,
		lng: -79.324215,
		current: true,
	},
	{
		id: "amd-intern",
		name: "AMD — Markham",
		role: "GPU Graphics Driver Validation & Debug Engineer Intern",
		lat: 43.8388816,
		lng: -79.3796933,
	},
	{
		id: "scotiabank",
		name: "Scotiabank — Toronto",
		role: "Global Wholesale Operations Research Student",
		lat: 43.6491113,
		lng: -79.3799877,
	},
];
