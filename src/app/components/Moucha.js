import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { GiFly } from "react-icons/gi";

export const Moucha = () => {
	const flyRef = useRef(null);
	const squareRef = useRef(null);

	useEffect(() => {
		const flyElement = flyRef.current;
		const container = flyElement.parentElement;
		const squareElement = squareRef.current;

		// Náhodné umiestnenie štvorca
		const squareSize = 100;
		const randomX = Math.random() * (container.clientWidth - squareSize);
		const randomY = Math.random() * (container.clientHeight - squareSize);

		squareElement.style.left = `${randomX}px`;
		squareElement.style.top = `${randomY}px`;

		// Inicializácia pozície a rýchlosti
		let posX = Math.random() * squareSize;
		let posY = Math.random() * squareSize;
		let speedX = (Math.random() - 0.5) * 2;
		let speedY = (Math.random() - 0.5) * 2;

		const updateFlyPosition = () => {
			// Náhodná zmena smeru a rýchlosti
			if (Math.random() < 0.02) {
				speedX = (Math.random() - 0.5) * 2;
				speedY = (Math.random() - 0.5) * 2;
			}

			posX += speedX;
			posY += speedY;

			// Zabránime mouchy opustiť štvorcové pole
			if (posX <= 0 || posX >= squareSize - flyElement.clientWidth) {
				speedX *= -1;
			}
			if (posY <= 0 || posY >= squareSize - flyElement.clientHeight) {
				speedY *= -1;
			}

			// Výpočet uhla rotácie na základe rýchlosti
			const angle = (Math.atan2(speedY, speedX) * 45) / Math.PI;

			// Aktualizácia štýlov mouchy
			flyElement.style.transform = `translate(${posX}px, ${posY}px) rotate(${angle}deg)`;

			// Rekurzívna animácia
			requestAnimationFrame(updateFlyPosition);
		};

		updateFlyPosition();
	}, []);

	return (
		<div
			ref={squareRef}
			style={{
				position: "absolute",
				width: "200px",
				height: "200px",
				pointerEvents: "none",
			}}
		>
			<div
				className={cn("absolute z-50 rotate-45")}
				ref={flyRef}
				style={{
					position: "absolute",
					width: "20px",
					height: "20px",
					borderRadius: "50%",
					pointerEvents: "none",
				}}
			>
				<GiFly className="text-primary-700 w-3 h-3" />
			</div>
		</div>
	);
};
