import React, { useEffect, useRef } from "react";
import { Virtuoso } from "react-virtuoso";

const InnerItem = React.memo(({ children }) => {
	return <div className="w-full h-full">{children}</div>;
});
InnerItem.displayName = "InnerItem";

export const MenuList = ({ options, children, getValue, ...rest }) => {
	const isLoginPage = rest.selectProps.isLoginPage;
	const virtuosoRef = useRef(null);
	const [option] = getValue();

	useEffect(() => {
		if (virtuosoRef?.current) {
			let selectedOptionIndex = 0;

			if (option) {
				selectedOptionIndex = options.findIndex((item) => item.value === option.value);
			}

			virtuosoRef.current.scrollToIndex({
				index: selectedOptionIndex,
				align: "start",
				behavior: "auto",
			});
		}
	}, [children, virtuosoRef, options, option]);

	const numberOfOptions = children.length;
	const optionHeight = 34;
	const height = numberOfOptions > 10 ? optionHeight * 10 : numberOfOptions * optionHeight;

	return (
		<Virtuoso
			className={`z-50 ${isLoginPage && "scrollbar-light"}`}
			ref={virtuosoRef}
			style={{
				height: `${height}px`,
				maxHeight: "200px",
				width: "max-content",
				minWidth: "100%",
				zIndex: 9999,
				backgroundColor: "#ffffff",
				color: "#515A67",
				fontSize: "14px",
				lineHeight: "20px",
				borderRadius: "4px",
				border: "1px solid #e8eaed",
			}}
			overscan={{ main: 2, reverse: 2 }}
			totalCount={children.length}
			itemContent={(index) => <InnerItem>{children[index]}</InnerItem>}
		/>
	);
};
