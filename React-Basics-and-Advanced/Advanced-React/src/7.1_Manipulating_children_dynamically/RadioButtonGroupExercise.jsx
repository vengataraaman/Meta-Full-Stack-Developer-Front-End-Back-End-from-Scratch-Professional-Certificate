import React, { useState } from "react";
import "./Radiobutton.css";

const RadioGroup = ({ onChange, selected, children }) => {
	// Use React.Children.map and React.cloneElement to clone the children
	// and pass the correct props to each RadioOption
	const RadioOptions = React.Children.map(children, (child, index) => {
		console.log(`selected [${selected}] child.props.value [${child.props.value}]`);

		return React.cloneElement(child, {
			...child.props,
			checked: selected === child.props.value,
			onChange: onChange,
		});
	});

	return <div className="RadioGroup">{RadioOptions}</div>;
};

const RadioOption = ({ value, checked, onChange, children }) => {
	// Hook up the onChange handler to call the onChange prop passed to RadioGroup
	// Also, make sure to pass the correct checked prop to the input element
	return (
		<div className="RadioOption">
			<input
				id={value}
				type="radio"
				name={value}
				value={value}
				checked={checked}
				onChange={(e) => {
					onChange(e.target.value);
				}}
			/>
			<label htmlFor={value}>{children}</label>
		</div>
	);
};

export default function RadioButtonGroupExercise() {
	const [selectedValue, setSelectedValue] = useState("");
	function handleOnChange(value) {
		setSelectedValue(value);
	}
	return (
		<div>
			<div>RadioButtonGroupExercise</div>

			<RadioGroup selected={selectedValue} onChange={handleOnChange}>
				<RadioOption value="1"> Option 1 </RadioOption>
				<RadioOption value="2"> Option 2 </RadioOption>
				<RadioOption value="3"> Option 3 </RadioOption>
			</RadioGroup>

			{/* <RadioGroup onChange={handleOnChange} selected={selectedValue}>
				<RadioOption value="social_media">Social Media</RadioOption>
				<RadioOption value="friends">Friends</RadioOption>
				<RadioOption value="advertising">Advertising</RadioOption>
				<RadioOption value="other">Other</RadioOption>
			</RadioGroup> */}
		</div>
	);
}

/*

Exercise: Build a Radio Group Component

You've learned about some advanced React
APIs, React.cloneElement and React.Children.map that allow you to modify the children of a 
component dynamically. In this exercise, you'll use these APIs to build a RadioGroup component.

On HTML, an input of type radio offers a checked property to determine whether a radio button is selected or not.

When building a radio group in React, in other words, a component that represents a set of choices where 
only one can be selected at a time, an initial implementation might look like this:

<RadioOption checked={false} onChange={handleOnChange} value="1" />
<RadioOption checked={true} onChange={handleOnChange} value="2" />
<RadioOption checked={false} onChange={handleOnChange} value="3" />


However, this approach is not ideal because it requires the user of the component to keep track of the state 
of each radio button, as well as setting state change handlers for each option.

Wouldn't it be great to remove any redundancies and reduce the state to the bare minimum while still
keeping the functionality intact? Well, this is a great example where component composition shines and 
enables developers to use a more intuitive and simpler set of props to define a component's API.

Instead of having the user of the component to keep track of the state of each radio button, 
you can have a parent RadioGroup component that is aware of the current selection and provides a 
handler to manage any selection change, without you having to explicitly pass the checked and 
onChange props to each RadioOption component.

The RadioGroup component can then leverage the children prop and 
use both React.cloneElement and React.Children.map to internally pass the checked and 
onChange props to each RadioOption child.

<RadioGroup selected={selectedValue} onChange={handleOnChange}>
  <RadioOption value="1" />
  <RadioOption value="2" />
  <RadioOption value="3" />
</RadioGroup>


Tips
The RadioGroup component receives the selected prop, a string that represents the value of 
the currently selected radio option. However, an individual RadioOption component only cares 
about whether it is selected or not, via the boolean checked prop. You would have to perform 
some small business logic inside the RadioGroup component to translate the selected prop to 
the checked prop that each RadioOption child receives.

Conclusion

In this lab, you learned through a practical example how to leverage both  
React.cloneElement and React.Children.map APIs to build modular components that embrace the children prop.
That allows you to offer a simple API to consumers and, as a result, minimize the amount of external 
local state required to make them work.




const RadioGroup = ({ onChange, selected, children }) => {
	// Use React.Children.map and React.cloneElement to clone the children
	// and pass the correct props to each RadioOption
	const RadioOptions = null;

	return <div className="RadioGroup">{RadioOptions}</div>;
};

const RadioOption = ({ value, checked, onChange, children }) => {
	// Hook up the onChange handler to call the onChange prop passed to RadioGroup
	// Also, make sure to pass the correct checked prop to the input element
	return (
		<div className="RadioOption">
			<input id={value} type="radio" name={value} />
			<label htmlFor={value}>{children}</label>
		</div>
	);
};

export default function RadioButtonGroupExercise() {
	return (
		<div>
			<div>RadioButtonGroupExercise</div>

			<RadioGroup selected={selectedValue} onChange={handleOnChange}>
				<RadioOption value="1" />
				<RadioOption value="2" />
				<RadioOption value="3" />
			</RadioGroup>
		</div>
	);
}
*/
