export const customSelectStyles = {
	option: (base, { data, isDisabled, isFocused, isSelected }) => {
		return {
			...base,
			backgroundColor: isFocused ? "#fbf6e3" : "#fffbeb",
			color: isDisabled ? "rgb(255 251 235)" : isSelected ? "#493b09" : data.color,
			cursor: isDisabled ? "not-allowed" : "pointer",

			":active": {
				...base[":active"],
				backgroundColor: !isDisabled ? (isSelected ? "#fffbeb" : "white") : undefined,
			},
		};
	},
	singleValue: (provided, { data }) => {
		return { ...provided, color: data.color };
	},
	control: (styles, { isFocused, isSelected }) => ({
		// should be option, not control
		...styles,
		backgroundColor: "transparent",
		borderColor: "#b45309",
		outline: isFocused || isSelected ? "none" : "none",
		color: styles.color,
		"&:hover": {
			borderColor: "#b45309",
		},
		boxShadow: "none",
		"&:focus-within": {
			borderColor: "#b45309",
		},
	}),
};
