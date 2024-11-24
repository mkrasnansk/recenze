import React, { useEffect, useState } from "react";
import { ReactSelect } from "./ReactSelect";

export const ReactSelectContainer = React.forwardRef(({ data, field, name }, ref) => {
	const [options, setOptions] = useState(
		data.map((e) => {
			return { label: e.title, value: e.id };
		})
	);

	useEffect(() => {
		setOptions(
			data.map((e) => {
				return { label: e.title, value: e.id };
			})
		);
	}, [data]);

	return (
		<ReactSelect
			options={options}
			setOptions={setOptions}
			value={options} // ???????????????????????????????????????????????????
			// label={!active ? active?.label : null}
			placeholder=""
			name={name}
			id={name}
			change={field.onChange}
			ref={ref}
			// creatableOption={true}
		/>
	);
});
ReactSelectContainer.displayName = "ReactSelectContainer";
