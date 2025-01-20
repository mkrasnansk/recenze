"use client";
import { Body, Column, Container, Head, Html, Img, Link, Row, Section, Text } from "@react-email/components";
const NoReplyPreRegistration = () => {
	return (
		<Html>
			<Head />
			<Body style={main}>
				<Container style={container}>
					<Row>
						<Column align="center" style={logo}>
							<Img width={39} height="57" src="http://recenze.sk.d.r6.wbsprt.com/logo.png" alt="logo recenze" />
						</Column>
					</Row>
					<Section style={sectionsBorders}>
						<Text style={paragraph}>Dobrý deň,</Text>
						<Text style={paragraph}>
							Potvrdzujeme prijatie vašej správy cez helpdesk na{" "}
							<Link href="www.recenze.sk" style={link}>
								www.recenze.sk
							</Link>
						</Text>
						<Text style={{ ...paragraph, fontWeight: "bolder" }}>
							Naši pracovníci sa budú vašou požiadavkou zaoberať čo najskôr.
						</Text>

						<Text style={paragraph}>
							V prípade, že ste žiadosť neposlali Vy, ignorujte prosím tento e-mail, prípadne nám napíšte na{" "}
							<Link href="[[HELP_LINK]]" style={link}>
								support@recenze.sk
							</Link>
						</Text>
						<Text style={paragraph}>
							Ďakujeme,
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

const content = {
	padding: "5px 20px 10px 20px",
	backgroundColor: "#f9f9f9",
};

const sectionsBorders = {
	borderBottom: "1px solid #333",
};

const sectionBorder = {
	borderBottom: "1px solid #333",
	width: "249px",
};

const sectionCenter = {
	borderBottom: "1px solid #333",
	width: "102px",
};

const link = {
	textDecoration: "underline",
	color: "#b45309",
};

const buttonLink = {
	color: "#ffffff",
	backgroundColor: "#333",
	padding: "15px 25px 15px 25px",
	fontWeight: "600",
	letterSpacing: "1px",
	borderRadius: "5px",
};

const column = {
	padding: "30px 0 30px 0",
	textAlign: "center",
};
const logo = {
	marginTop: "30px",
	padding: "30px",
};