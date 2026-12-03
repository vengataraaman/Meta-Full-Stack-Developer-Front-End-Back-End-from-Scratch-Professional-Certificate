import React, { useState } from "react";

/* 
	In Controlled Components --> Component state handles the form data 
*/


// Controlled inputs accept their current value as a prop and a callback to change that value.
// That implies that the value of the input has to live in the React state somewhere.
// Typically, the component that renders the input (like a form component) saves that in its state:

// As a result, your data (React state) and UI (input tags) are always in sync.
// Another implication is that forms can respond to input changes immediately, for example, by:
// 		Instant validation per field
// 		Disabling the submit button unless all fields have valid data
// 		Enforcing a specific input format, like phone or credit card numbers
// Sometimes you will find yourself not needing any of that. In that case uncontrolled could be a more straightforward choice.

function Controlled_Inputs() {
	const [value, setValue] = useState("");

	const handleChange = (e) => {
		setValue(e.target.value);
		console.log(e.target.value);
	};

	return (
		<>
			<div>Controlled_Inputs</div>
			<form>
				<input value={value} onChange={handleChange} type="text" />
			</form>
		</>
	);
}

export default Controlled_Inputs;
