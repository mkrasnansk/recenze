"use client";
import { Body, Column, Container, Head, Html, Img, Link, Row, Section, Text } from "@react-email/components";

const NoReplyPreRegistration = ({ userToken }) => {
	return (
		<Html>
			<Head />
			<Body style={main}>
				<Container style={container}>
					<Section style={sectionsBorders}>
						<Text style={paragraph}>Dobrý deň</Text>
						<Text style={paragraph}>
							Sme nadšení, že vás môžeme privítať v našej komunite na{" "}
							<Link href="https://recenze.sk" style={link}>
								www.recenze.sk
							</Link>
							. Vaša registrácia do nášho newslettera bola úspešne prijatá!
						</Text>
						<Text style={{ ...paragraph, fontWeight: "bolder" }}>
							Pripravte sa na pravidelné aktualizácie, novinky a špeciálne ponuky! Ako prvých vás budeme informovať o
							najnovších správach a exkluzívnych akciách.
						</Text>
						<Text style={paragraph}>
							Na tento e-mail neodpovedajte, je odosielaný automaticky. Ak máte otázky, kontaktujte nás na{" "}
							<Link href="mailto:support@recenze.sk" style={link}>
								support@recenze.sk
							</Link>
						</Text>
						<Text style={paragraph}>Ďakujeme, že ste sa prihlásili na odber nášho newslettera.</Text>
						<Text style={paragraph}>
							S pozdravom,
							<br />
							tím RECENZE
						</Text>
					</Section>
					<Section>
						<Text style={paragraph}>
							Zrušiť svoju registráciu, môžete kliknutím na{" "}
							<Link href={`https://www.recenze.sk/cancel?token=${userToken}`} style={link}>
								zrušiť registráciu
							</Link>
							.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
};

export default NoReplyPreRegistration;

const fontFamily = "HelveticaNeue,Helvetica,Arial,sans-serif";
const main = {
	backgroundColor: "#f9f9f9",
	fontFamily,
};

const paragraph = {
	lineHeight: 1.5,
	fontSize: 14,
	color: "#444746",
};

const container = {
	maxWidth: "580px",
	margin: "30px auto",
	backgroundColor: "#ffffff",
};

const sectionsBorders = {
	borderBottom: "1px solid #333",
};

const link = {
	textDecoration: "underline",
	color: "#71986b",
};

const logo = {
	marginBottom: "20px",
};
