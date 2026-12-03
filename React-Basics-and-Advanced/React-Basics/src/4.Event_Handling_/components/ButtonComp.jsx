export function ButtonComp(props) {
	const clickHandler = () => {
		console.log("Clicked");
	};

	// In HTML this looks like
	// <button onclick="clickHandler()">{props.title} </button>;

	return <button onClick={clickHandler}>{props.title} </button>;
}

export function ButtonCompMouseOver(props) {
	const clickHandler = () => {
		console.log("MouseOver");
	};

	return <button onMouseOver={clickHandler}> {props.title}</button>;
}

export function ButtonCompEmbeddingExpression(props) {
	const clickHandler = () => console.log("MouseOver");

	return (
		<>
			{/* Handling events using inline anonymous ES5 functions */}
			<button
				onClick={function () {
					console.log("first example");
				}}
			>
				An inline anonymous ES5 function event handler
			</button>

			{/* Handling events using inline anonymous ES6 functions (arrow functions) */}
			<button onClick={() => console.log("second example")}>An inline anonymous ES6 function event handler</button>
		</>
	);
}
