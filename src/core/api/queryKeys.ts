export const queryKeys = {
	prCycles: {
		all: ["pr-cycles"],
		detail: (id: string) => ["pr-cycles", id],
	},
	criteria: {
		all: ["criteria"],
		byRole: (role: string) => ["criteria", role],
	},
	forms: {
		all: ["forms"],
		detail: (id: string) => ["forms", id],
	},
	performanceLogs: {
		all: ["performance-logs"],
		byEmployee: (id: string) => ["performance-logs", "employee", id],
	},
	acknowledgements: {
		all: ["acknowledgements"],
		byEmployee: (id: string) => ["acknowledgements", "employee", id],
	},
	peerAssignments: {
		all: ["peer-assignments"],
		byCycle: (cycleId: string) => ["peer-assignments", "cycle", cycleId],
	},
	roundTables: {
		all: ["round-tables"],
		detail: (id: string) => ["round-tables", id],
	},
	peerRequests: {
		all: ["peer-requests"],
		byEmployee: (id: string) => ["peer-requests", "employee", id],
	},
};
