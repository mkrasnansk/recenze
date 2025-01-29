"use client";
import { Body, Column, Container, Head, Html, Img, Link, Row, Section, Text } from "@react-email/components";

const NoReplyPreRegistration = () => {
	return (
		<Html>
			<Head />
			<Body style={main}>
				<Container style={container}>
					<Section style={sectionsBorders}>
						<Text style={paragraph}>Dobrý deň,</Text>
						<Text style={paragraph}>
							S radosťou potvrdzujeme prijatie vašej pred-registrácie do nadchádzajúcej súťaže na{" "}
							<Link href="www.recenze.sk" style={link}>
								www.recenze.sk
							</Link>
							.
						</Text>
						<Text style={{ ...paragraph, fontWeight: "bolder" }}>
							Buďte pripravení! Ako prvých vás budeme informovať o ďalších krokoch a dôležitých termínoch.
						</Text>
						<Text style={paragraph}>
							Ak by ste chceli zrušiť svoju pred-registráciu, môžete tak urobiť kliknutím na{" "}
							<Link href="[[CANCEL_LINK]]" style={link}>
								zrušiť pred-registráciu
							</Link>
							.
						</Text>
						<Text style={paragraph}>
							Na tento e-mail neodpovedajte, je odosielaný automaticky. Ak máte otázky, kontaktujte nás na{" "}
							<Link href="[[HELP_LINK]]" style={link}>
								support@recenze.sk
							</Link>
						</Text>
						<Text style={paragraph}>Ďakujeme, že ste sa rozhodli zúčastniť našej súťaže. Tešíme sa na vašu účasť!</Text>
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
