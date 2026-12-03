import Card from "./components/Card";

const randNum = () => Math.floor(Math.random() * 100) + 1;

function Lab_Multiple_Components() {
	return (
		<div>
			<h1>Task: Add three Card elements</h1>
			<Card h2="First card's h2" h3="First card's h3" />
			<Card h2="Second card's h2" h3="Second card's h3" />
			<Card h2="Third card's h2" h3={randNum().toString()} />
		</div>
	);
}

export default Lab_Multiple_Components;
