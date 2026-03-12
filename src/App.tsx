import { type Component, createSignal, onMount } from "solid-js";

const App: Component = () => {
	const [speed, setSpeed] = createSignal(0);

	return (
		<>
			<div
				style={{
					"background-color": `hsl(${(1 - speed() / 100) * 240}, 70%, 50%)`,
					transition: "background-color 0.2s ease",
				}}
				class="ring-container"
			>
				<h1>Current Speed {speed()}</h1>
			</div>{" "}
		</>
	);
};

export default App;
