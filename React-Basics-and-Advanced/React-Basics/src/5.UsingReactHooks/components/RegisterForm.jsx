import { useRef, useState } from "react";

// useState	                        useRef
// ----------                       -------------
// Stores changing data	            Stores a reference or mutable value
// Updating it causes a re-render   Updating .current does not cause a re-render
// Used to update displayed UI	    Often used to access DOM elements

function TextInputWithFocusButton() {
	const inputEl = useRef(null);

	// ref={inputEl}  - this statement connects the inputEl to the input.
	// So it points to the input.

	// inputEl.current - this points to the current component input

	function handleClick() {
		// this Places the cursor inside the input
		inputEl.current.focus();
	}

	return (
		<>
			<input ref={inputEl} type="text" />
			<button onClick={handleClick}>Focus the input</button>
		</>
	);
}

function RegisterForm(props) {
	// You can only call hooks at the top level of your component or your own hooks.
	// You cannot call hooks inside loops or conditions.
	// You can only call hooks from React functions, and not regular JavaScript functions.

	const [formData, setFormData] = useState({
		firstName: "Luke",
		lastName: "Jones",
		email: "lukeJones@sculpture.com",
	});

	function handleChange(event) {
		const { name, value } = event.target;
		console.log(` ${name} ${value}`); // getting from name="firstName" atribute from the input
		setFormData({
			...formData,
			[name]: value,
		});
	}

	return (
		<>
			<h6>RegisterForm</h6>
			<label>
				First name:
				<input name="firstName" value={formData.firstName} onChange={handleChange} />
				<p>You typed: {formData.firstName}</p>
			</label>

			<label>
				Email:
				<input name="email" value={formData.email} onChange={handleChange} />
				<p>You typed: {formData.email}</p>
			</label>

			<TextInputWithFocusButton />
		</>
	);
}

export default RegisterForm;
