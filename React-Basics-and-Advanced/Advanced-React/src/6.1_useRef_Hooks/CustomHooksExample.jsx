import React from "react";
import { useState, useEffect, useRef } from "react";

export default function CustomHooksExample() {
	const [day, setDay] = useState("Monday");
	const prevDay = usePrevious(day);
	const getNextDay = () => {
		if (day === "Monday") {
			setDay("Tuesday");
		} else if (day === "Tuesday") {
			setDay("Wednesday");
		} else if (day === "Wednesday") {
			setDay("Thursday");
		} else if (day === "Thursday") {
			setDay("Friday");
		} else if (day === "Friday") {
			setDay("Monday");
		}
	};
	return (
		<div style={{ padding: "40px" }}>
			<h4>
				Today is: {day}
				<br />
				{prevDay && <span>Previous work day was: {prevDay}</span>}
			</h4>
			<button onClick={getNextDay}>Get next day</button> {" "}
		</div>
	);
}

// Its purpose is to remember the previous value of a state or prop,
// so you can compare the previous value with the current value.
function usePrevious(val) {
	const ref = useRef();
	// useEffect
	// - Runs after the component renders.
	// - Stores the current value inside ref.current.
	// - Runs again whenever val changes.
	useEffect(() => {
		ref.current = val; // Updating ref.current does not trigger a re-render.
	}, [val]);
	return ref.current;
}

// Q: Why do we use useEffect inside the usePrevious custom Hook?

// Answer: Because useEffect runs after rendering.
// This allows us to store the current value after the render is completed,
// so that on the next render we can access the previous value.
// Remember this combination:
// - useRef → Stores the previous value.
// - useEffect → Updates the stored value after rendering.
// - return ref.current → Gives us the previous value.

// 3. When should we use useEffect in custom Hooks?
// Scenario	                useEffect needed?
// Managing counter state	    No
// Calculating a value	        No
// Filtering an array	        No
// Updating document title	    Yes
// Fetching data from an API	Often, yes
// Setting up event listeners	Yes
// Setting up timers	        Yes
// Accessing previous state using usePrevious	Yes, in this implementation
