import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "wadesinc-io",
		compatibilityDate: "2026-12-26",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "@tanstack/react-start/server-entry",
		placement: {
			mode: "smart",
		},
		observability: {
			logs: {
				enabled: true,
			},
		},
	},
});
