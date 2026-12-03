import React, { useEffect, useState } from "react";
import "./styles.css";

const MousePosition = ({ render }) => {
	const [mousePosition, setMousePosition] = useState({
		x: 0,
		y: 0,
	});

	useEffect(() => {
		const handleMousePositionChange = (e) => {
			// Use e.clientX and e.clientY to access the mouse position on the screen
			setMousePosition({
				x: e.clientX,
				y: e.clientY,
			});
		};

		window.addEventListener("mousemove", handleMousePositionChange);

		return () => {
			window.removeEventListener("mousemove", handleMousePositionChange);
		};
	}, []);

	// What should be returned here?
	// return render(mousePosition);
	return render({ mousePosition });
};

// This component should not receive any props
const PanelMouseLogger = ({ mousePosition }) => {
	// The below if statement can be removed after the render props pattern is implemented
	if (!mousePosition) {
		return null;
	}
	return (
		<div className="BasicTracker">
			<p>Mouse position:</p>
			<div className="Row">
				<span>x: {mousePosition.x}</span>
				<span>y: {mousePosition.y}</span>
			</div>
		</div>
	);
};

// This component should not receive any props
const PointMouseLogger = ({ mousePosition }) => {
	// The below if statement can be removed after the render props pattern is implemented
	if (!mousePosition) {
		return null;
	}
	return (
		<p>
			({mousePosition.x}, {mousePosition.y})
		</p>
	);
};

const PanelMouseLogger2 = () => {
	return (
		<div className="BasicTracker">
			<p>Mouse position:</p>
			<MousePosition
				render={({ mousePosition }) => (
					<div className="Row">
						<span>x: {mousePosition.x}</span>
						<span>y: {mousePosition.y}</span>
					</div>
				)}
			/>
		</div>
	);
};

const PointMouseLogger2 = () => {
	return (
		<MousePosition
			render={({ mousePosition }) => (
				<p>
					({mousePosition.x}, {mousePosition.y})
				</p>
			)}
		/>
	);
};

function MouseLoggerUsingRenderProps() {
	return (
		<div className="App">
			<header className="Header">Little Lemon Restaurant 🍕</header>
			{/* <PanelMouseLogger /> */}
			{/* <PointMouseLogger /> */}

			{/* <MousePosition render={(mousePosition) => <PanelMouseLogger mousePosition={mousePosition} />} /> */}
			{/* <MousePosition render={(mousePosition) => <PointMouseLogger mousePosition={mousePosition} />} /> */}

			{/* <MousePosition
				render={(mousePosition) => {
					return (
						<>
							<PanelMouseLogger mousePosition={mousePosition} />
							<PointMouseLogger mousePosition={mousePosition} />
						</>
					);
				}}
			/> */}

			<PanelMouseLogger2 />
			<PointMouseLogger2 />
		</div>
	);
}

export default MouseLoggerUsingRenderProps;
