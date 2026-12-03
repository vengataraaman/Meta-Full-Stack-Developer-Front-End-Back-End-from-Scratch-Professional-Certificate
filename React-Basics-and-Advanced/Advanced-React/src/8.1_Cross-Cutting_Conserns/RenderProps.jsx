import React, { useEffect, useState } from "react";

const DataFetcher = ({ render, url }) => {
	const [data, setData] = useState([]);

	useEffect(() => {
		// Simulting Data Fetch API
		if (url.includes("deserts")) {
			setTimeout(() => {
				setData(["cake", "ice cream", "pie", "brownies"]);
			}, 3000);
		} else {
			setData(["water", "soda", "juice"]);
		}
	}, []);

	return render(data);
};

const DessertCount = () => {
	return (
		<DataFetcher
			url="https://littlelemon/deserts"
			render={(data) => (
				<p>
					{data} - {data.length} desserts
				</p>
			)}
		/>
	);
};
const DrinksCount = () => {
	return (
		<DataFetcher
			url="https://littlelemon/drinks"
			render={(data) => (
				<h3>
					{data} - {data.length} desserts
				</h3>
			)}
		/>
	);
};

// Render Props is a React technique for sharing reusable logic between components by passing a function as a prop.

// One component contains the logic,
// and another component decides what UI should be displayed using that logic.
export default function RenderProps() {
	return (
		<div>
			<div>RenderProps</div>
			<DessertCount />
			<DrinksCount />
		</div>
	);
}
