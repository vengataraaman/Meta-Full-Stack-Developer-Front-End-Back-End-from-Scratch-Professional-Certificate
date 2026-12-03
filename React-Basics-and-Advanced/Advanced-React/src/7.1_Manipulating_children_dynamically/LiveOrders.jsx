import React from "react";
import RadioButtonGroupExercise from "./RadioButtonGroupExercise";

// In React, manipulating children dynamically in JSX means
// accessing, modifying, arranging, or adding properties to child components that are passed from a parent component.

function Row({ children, spacing }) {
	const childStyle = {
		marginLeft: `${spacing}px`,
	};

	return (
		<div style={{ display: "flex", flexDirection: "row" }}>
			{React.Children.map(children, (child, index) => {
				return React.cloneElement(child, {
					style: {
						...child.props.style,
						...(index > 0 ? childStyle : {}),
					},
				});
			})}
		</div>
	);
}

export default function LiveOrders() {
	return (
		<div>
			<div>LiveOrders</div>
			<Row spacing={32}>
				<p>Pizza Margarita</p>
				<p>2</p>
				<p>30$</p>
				<p>18:30</p>
				<p>John Doe</p>
			</Row>

			<RadioButtonGroupExercise />
		</div>
	);
}

// Remember this simple distinction:
// 		- React.Children.map() → Iterate through children.
// 		- React.cloneElement() → Clone children and inject or override props.
// 		- props.children → Access the content passed from the parent.

// My recommendation: Understand these APIs because they are useful when building reusable component libraries,
// particularly Tabs, Accordions, Dropdowns, and compound components.
// However, don't use them when ordinary props or CSS can solve the problem more simply.
