import React from "react";
import Uncontrolled_Inputs from "./Uncontrolled_Inputs";
import Controlled_Inputs from "./Controlled_Inputs";
import File_Input_Is_UnControlled from "./File_Input_Is_UnControlled";

function UncontrolledVsControlledForm() {
	return (
		<div>
			Uncontrolled Vs ControlledForm
			<Uncontrolled_Inputs />
			<Controlled_Inputs />
			<File_Input_Is_UnControlled />
		</div>
	);
}

export default UncontrolledVsControlledForm;
