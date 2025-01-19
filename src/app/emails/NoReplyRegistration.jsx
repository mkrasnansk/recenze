"use client";
import { Body, Column, Container, Head, Html, Link, Row, Section, Text } from "@react-email/components";

const NoReplyPreRegistration = () => {
	return (
		<Html>
			<Head />
			<Body style={main}>
				<Container style={container}>
					<Row>
						<Column align="center" style={logo}>
							<svg
								style={{ width: "25px", height: "25px", border: "1.5px solid #b45309" }}
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke="#b45309"
								strokeWidth="1"
							>
								<path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
							</svg>
							<svg
								style={{ width: "25px", height: "25px", border: "1.5px solid #b45309" }}
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke="#b45309"
								strokeWidth="1"
							>
							</svg>
							<svg
								style={{ width: "25px", height: "25px", border: "1.5px solid #b45309" }}
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke="#b45309"
								strokeWidth="1"
							>
							</svg>
						</Column>
					</Row>

					<Section style={content}>
						<Text style={paragraph}>Dobrý deň,</Text>
						<Text style={paragraph}>
							Posielame Vám{" "}
							<Link href="[[CRM_TICKETPORTAL_LINK]]" style={link}>
								www.recenze.sk
							</Link>
						</Text>
						<Text style={paragraph}>Ak si prajete zmeniť heslo, kliknite prosím na nasledujúce tlačidlo: </Text>
						<Row>
							<Column align="center" style={column}>
								<Link href="[[RESET_PASSWORD_LINK]]" style={buttonLink}>
									Zmeniť heslo
								</Link>
							</Column>
						</Row>
						<Text style={paragraph}>
							V prípade, že ste žiadosť o zmenu neposlali Vy, ignorujte prosím tento e-mail, prípadne nám napíšte na{" "}
							<Link href="[[HELP_LINK]]" style={link}>
								support@recenze.sk
							</Link>
						</Text>
						<Text style={paragraph}>
							Ďakujeme,
							<br />
							Ticketportal tím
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
	backgroundColor: "#efeef1",
	fontFamily,
};

const paragraph = {
	lineHeight: 1.5,
	fontSize: 14,
};

const container = {
	maxWidth: "580px",
	margin: "30px auto",
	backgroundColor: "#ffffff",
};

const content = {
	padding: "5px 20px 10px 20px",
};

const sectionsBorders = {
	width: "100%",
	display: "flex",
};

const sectionBorder = {
	borderBottom: "#b45309",
	width: "249px",
};

const sectionCenter = {
	borderBottom: "1px solid #b45309",
	width: "102px",
};

const link = {
	textDecoration: "underline",
	color: "#b45309",
};

const buttonLink = {
	color: "#ffffff",
	backgroundColor: "#b45309",
	padding: "15px 25px 15px 25px",
	fontWeight: "600",
	letterSpacing: "1px",
};

const column = {
	padding: "30px 0 30px 0",
};

const logo = {
	padding: "30px",
	display: "flex",
	flexDirection: "column",
	gap: "5px",
	justifyContent: "center",
	alignItems: "center",
};
