import React from "react";

const desserts = [
	{
		name: "Chocolate Cake",
		calories: 400,
		createdAt: "2022-09-01",
	},
	{
		name: "Ice Cream",
		calories: 200,
		createdAt: "2022-01-02",
	},
	{
		name: "Tiramisu",
		calories: 300,
		createdAt: "2021-10-03",
	},
	{
		name: "Cheesecake",
		calories: 600,
		createdAt: "2022-01-04",
	},
];

// 1. The first requirement is to display desserts that have less than 500 calories.
// 2. The second requirement you have to implement is sorting the list by calories, from low to high or in ascending order.

function FoodCaloriesList() {
	const lowCaloriesDesserts = desserts
		.filter((dessert) => {
			return dessert.calories < 500;
		})
		.sort((a, b) => {
			return a.calories - b.calories;
		})
		.map((dessert) => {
			return (
				<li>
					{dessert.name} - {dessert.calories} cal
				</li>
			);
		});

	return (
		<div>
			<ul>{lowCaloriesDesserts}</ul>
		</div>
	);
}

export default FoodCaloriesList;
