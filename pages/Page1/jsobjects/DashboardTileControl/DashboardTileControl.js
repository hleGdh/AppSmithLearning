export default {
	// Helper function to create the object structure
	createTile: (name, visible, tags) => ({
		name,
		visible,
		tags
	}),

	// Your list using the helper
	tiles: [
		{ name: "Beam Deflection", visible: false, tags: ["ANF", "Reactor"] },
		{ name: "Torsion", visible: true, tags: ["ANF"] }
	],

	// Or using the helper function if you need logic
	getTiles() {
		return [
			this.createTile("Beam Deflection", true, ["ANF", "Reactor"]),
			this.createTile("Torsion", true, ["ANF"])
		];
	}
}
