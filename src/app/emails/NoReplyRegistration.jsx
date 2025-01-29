"use client";
import { Body, Column, Container, Head, Html, Img, Link, Row, Section, Text } from "@react-email/components";

const NoReplyPreRegistration = () => {
	return (
		<Html>
			<Head />
			<Body style={main}>
				<Container style={container}>
					<Section style={sectionsBorders}>
						<Text style={paragraph}>Dobrý deň</Text>
						<Text style={paragraph}>
							Vitajte na{" "}
							<Link href="www.recenze.sk" style={link}>
								www.recenze.sk
							</Link>
							! Sme radi, že ste sa rozhodli pripojiť k našej komunite.
						</Text>
						<Text style={{ ...paragraph, fontWeight: "bolder" }}>
							Prosím, potvrďte svoju registráciu kliknutím na nasledujúci odkaz:
						</Text>
						<Text style={paragraph}>
							<Link href="[[CONFIRMATION_LINK]]" style={link}>
								Potvrdiť registráciu
							</Link>
						</Text>
						<Text style={paragraph}>Ak ste sa neregistrovali na našej stránke, ignorujte tento e-mail.</Text>
						<Text style={paragraph}>
							Na tento e-mail neodpovedajte, je odosielaný automaticky. Ak máte otázky, kontaktujte nás na{" "}
							<Link href="[[HELP_LINK]]" style={link}>
								support@recenze.sk
							</Link>
						</Text>
						<Text style={paragraph}>
							S pozdravom,
							<br />
							tím RECENZE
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
