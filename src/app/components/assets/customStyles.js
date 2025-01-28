export const customSelectStyles = {
	option: (base, { data, isDisabled, isFocused, isSelected }) => {
		const isDarkMode = document.documentElement.classList.contains("dark");
		return {
			...base,
			backgroundColor: isFocused ? (isDarkMode ? "#2c2c2c" : "#8d8d8d") : isDarkMode ? "#333" : "#ccc",
			color: isDisabled
				? "rgb(255 251 235)"
				: isSelected
					? isDarkMode
						? "#b3a308"
						: "#493b09"
					: isDarkMode
						? "#fff"
						: "#000",
			cursor: isDisabled ? "not-allowed" : "pointer",

			":active": {
				...base[":active"],
				backgroundColor: !isDisabled
					? isSelected
						? isDarkMode
							? "#444"
							: "#fffbeb"
						: isDarkMode
							? "#333"
							: "white"
					: undefined,
			},
		};
	},
	singleValue: (provided, { data }) => {
		const isDarkMode = document.documentElement.classList.contains("dark");
		return { ...provided, color: isDarkMode ? "#fff" : data.color };
	},
	control: (styles, { isFocused, isSelected }) => {
		const isDarkMode = document.documentElement.classList.contains("dark");
		return {
			...styles,
			backgroundColor: "transparent",
			outline: isFocused || isSelected ? "none" : "none",
			color: isDarkMode ? "#fff" : styles.color,
			boxShadow: "none",
			"&:focus-within": {
				borderColor: isDarkMode ? "#555" : "#ccc",
			},
		};
	},
	menu: (styles) => {
		const isDarkMode = document.documentElement.classList.contains("dark");
		return {
			...styles,
			backgroundColor: isDarkMode ? "#333" : "#fff",
			color: isDarkMode ? "#fff" : "#000",
		};
	},
	
};
