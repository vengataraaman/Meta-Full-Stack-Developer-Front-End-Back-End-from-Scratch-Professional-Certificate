import React, { useReducer } from "react";
import Counter from "./Counter";

// The useState hook => is best used on primitive data types, such as strings, numbers, or booleans.
// The useReducer hook => is best used on more complex data, specifically, arrays or objects.

// useReducer is a React Hook that manages state using a reducer function and dispatch actions.
// It is useful when state updates involve multiple actions or complex logic.

// 6. When should you use useReducer?
// Consider using useReducer when:
// - You have multiple ways to update the same state.
// - State logic is becoming complicated.
// - Multiple state values depend on each other.
// - You want to keep state-update logic in one centralized function.

const reducer = (state, action) => {
	if (action.type === "buy_ingrediants") return { money: state.money - 10 };
	if (action.type === "sell_a_meal") return { money: state.money + 10 };
	if (action.type === "celebrity_visit") return { money: state.money + 5000 };
};

export default function UseReducerHooksDemo() {
	const initialState = { money: 10 };

	// state	    Current state value
	// dispatch	    Function used to send an action
	// reducer	    Function that decides how state changes
	// initialState	Initial state value
	const [state, dispatch] = useReducer(reducer, initialState);

	return (
		<div>
			<div>UseReducerHooksDemo</div>
			<h1>Wallet: {state.money}</h1>

			<button
				onClick={() => {
					dispatch({ type: "buy_ingrediants" });
				}}
			>
				Shopping for Veggies
			</button>
			<button
				onClick={() => {
					dispatch({ type: "sell_a_meal" });
				}}
			>
				Server a meal to the customer
			</button>

			<button
				onClick={() => {
					dispatch({ type: "celebrity_visit" });
				}}
			>
				Celebrity Visit
			</button>

			<div>
				<Counter />
			</div>
		</div>
	);
}
