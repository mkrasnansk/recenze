"use client";
import { Body, Column, Container, Head, Html, Img, Link, Row, Section, Text } from "@react-email/components";

const NoReplyHelpMessage = () => {
    return (
        <Html>
            <Head />
            <Body style={main}>
                <Container style={container}>
                    <Section style={sectionsBorders}>
                        <Text style={paragraph}>Dobrý deň,</Text>
                        <Text style={paragraph}>
                            Potvrdzujeme prijatie vašej správy cez helpdesk na{" "}
                            <Link href="www.recenze.sk" style={link}>
                                www.recenze.sk
                            </Link>.
                        </Text>
                        <Text style={{ ...paragraph, fontWeight: "bolder" }}>
                            Naši pracovníci sa budú vašou požiadavkou zaoberať čo najskôr a budeme vás informovať o ďalších krokoch.
                        </Text>
                        <Text style={paragraph}>
                            Ak ste túto žiadosť neposlali vy, prosím ignorujte tento e-mail alebo nás kontaktujte na{" "}
                            <Link href="[[HELP_LINK]]" style={link}>
                                support@recenze.sk
                            </Link>.
                        </Text>
                        <Text style={paragraph}>
                            Ďakujeme, že ste sa obrátili na náš helpdesk. Sme tu, aby sme vám pomohli!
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

export default NoReplyHelpMessage;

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