import React from "react";
import FoodCaloriesList from "./FoodCaloriesList";
import Keys_within_List_Component from "./Keys_within_List_Component";

const data = [
	{
		id: 1,
		title: "Grilled Chicken",
		description: "Grilled chicken with mashed potatoes and vegetables.",
		image: "grilled-chicken.jpg",
		price: 18.99,
	},
	{
		id: 2,
		title: "Spaghetti Bolognese",
		description: "Spaghetti with beef tomato sauce and parmesan.",
		image: "spaghetti.jpg",
		price: 16.5,
	},
	{
		id: 3,
		title: "Grilled Salmon",
		description: "Grilled salmon with lemon butter sauce and rice.",
		image: "salmon.jpg",
		price: 22.99,
	},
	{
		id: 4,
		title: "Classic Beef Burger",
		description: "Beef burger with cheddar cheese and crispy fries.",
		image: "burger.jpg",
		price: 17.99,
	},
	{
		id: 5,
		title: "Chicken Mushroom Risotto",
		description: "Roasted chicken with creamy mushroom risotto.",
		image: "risotto.jpg",
		price: 20.99,
	},
];

const topDishes = data.map((dish) => {
	return {
		content: `${dish.title} - ${dish.description}`,
		price: dish.price,
	};
});

function TransformingLists() {
	const topDishesListItems = data.map((dish) => {
		const item = `${dish.title} - ${dish.price}`;
		return <li>{item}</li>;
	});

	return (
		<div style={{ textAlign: "left" }}>
			<div>TransformingLists</div>
			<ul>{topDishesListItems}</ul>

			<div>FoodCaloriesList</div>
			<FoodCaloriesList />

			<Keys_within_List_Component />
		</div>
	);
}

export default TransformingLists;
