import React, { useReducer } from "react";

// 1. Reducer function
function reducer(state, action) {
	switch (action.type) {
		case "INCREMENT":
			return state + 1;

		case "DECREMENT":
			return state - 1;

		case "RESET":
			return 0;

		default:
			return state;
	}
}

function Counter() {
	// 2. Initialize useReducer
	const [count, dispatch] = useReducer(reducer, 0);

	return (
		<div>
			<h2>Count: {count}</h2>

			{/* 3. Dispatch actions */}
			<button onClick={() => dispatch({ type: "INCREMENT" })}>Increment</button>

			<button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</button>

			<button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
		</div>
	);
}

export default Counter;
