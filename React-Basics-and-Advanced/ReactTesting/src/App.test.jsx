import { describe, test, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import FeedbackForm from "./components/FeedbackForm";

describe("Feedback Form", () => {
	test("User is able to submit the form if the score is lower than 5 and additional feedback is provided", () => {
		const score = "3";
		const comment = "The pizza crust was too thick";
		const handleSubmit = vi.fn();
		render(<FeedbackForm onSubmit={handleSubmit} />);

		// You have to write the rest of the test below to make the assertion pass
		const rangeInput = screen.getByLabelText(/Score:/);
		fireEvent.change(rangeInput, { target: { value: score } });

		const textArea = screen.getByLabelText(/Comments:/);
		fireEvent.change(textArea, { target: { value: comment } });

		// const submitButton = screen.getByRole("button", { name: /submit/i }); //screen.getByRole("button");
		const submitButton = screen.getAllByRole("button", { name: "Submit" });
		fireEvent.click(submitButton[0]);

		expect(handleSubmit).toHaveBeenCalledWith({
			score,
			comment,
		});
	});

	test("User is able to submit the form if the score is higher than 5, without additional feedback", () => {
		const score = "10";
		const handleSubmit = vi.fn();
		render(<FeedbackForm onSubmit={handleSubmit} />);

		// You have to write the rest of the test below to make the assertion pass

		const rangeInput = screen.getByLabelText(/Score:/);
		fireEvent.change(rangeInput, { target: { value: score } });

		// const submitButton = screen.getByRole("button", { name: /submit/i }); //screen.getByRole("button");
		const submitButton = screen.getAllByRole("button");
		fireEvent.click(submitButton[1]);

		// console.log(submitButton.length);

		expect(handleSubmit).toHaveBeenCalledWith({
			score,
			comment: "",
		});
	});
});
