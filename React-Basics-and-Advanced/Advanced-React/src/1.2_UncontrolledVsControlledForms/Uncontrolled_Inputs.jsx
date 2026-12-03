import React, { useRef } from "react";
/* 
	In Uncontrolled Components --> DOM Handles the form data
*/

// Uncontrolled Inputs

// Uncontrolled inputs are like standard HTML form inputs:
// They remember exactly what you typed, being the DOM itself that maintains that internal state.
// How can you then get their value? The answer is by using a React ref.

export default function Uncontrolled_Inputs() {
	const inputRef = useRef(null);

	const handleSubmit = () => {
		// In other words, you must pull the value from the field when needed.
		const inputValue = inputRef.current?.value ?? "";
		console.log("inputValue: ", inputValue);
	};

	return (
		<form onSubmit={handleSubmit}>
			<input ref={inputRef} type="text" />
		</form>
	);
}
