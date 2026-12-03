import React, { useContext, useState } from "react";
import ThemeContextProvider, { ThemeContext } from "./ThemeContextProvider";
import MainPage from "./MainPage";

function DarkLightThemeApp() {
	return (
		<ThemeContextProvider>
      
      {/* Since MainPage is using the Context it has tobe inside the ThemeContextProvider */}
			<MainPage />

		</ThemeContextProvider>
	);
}

export default DarkLightThemeApp;
