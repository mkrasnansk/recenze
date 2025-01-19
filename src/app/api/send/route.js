import { Resend } from "resend";
import nodemailer from "nodemailer";

const resend = new Resend(process.env.RESEBD_API_KEY);

export async function POST(request) {
	const body = await request.json();

	if (!body.recipients || !body.subject || !body.template) {
		return Response.json({ error: "Missing required fields" }, { status: 400 });
	}

	const username = process.env.NODE_EMAIL_USERNAME;
	const password = process.env.NODE_EMAIL_PASSWORD;
	const myEmail = process.env.NODE_PERSONAL_EMAIL;

	console.log(username, password);

	try {
		const transporter = nodemailer.createTransport({
			host: "smtp.recenze.sk",
			port: 587,
			secure: false,
			tls: {
				ciphers: "SSLv3",
				rejectUnauthorized: false,
			},

			auth: {
				user: username,
				pass: password,
			},
		});

		const mail = await transporter.sendMail({
			from: username,
			to: body.recipients,
			replyTo: "",
			subject: body.subject,
			html: `
				<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
			 	<html dir="ltr" lang="en">
            		<head>
						<meta content="text/html; charset=UTF-8" http-equiv="Content-Type" />
    					<meta name="x-apple-disable-message-reformatting" />
			  		</head>
  					<body style="background-color:#efeef1;font-family:HelveticaNeue,Helvetica,Arial,sans-serif">
						${body.template}
					</body>
        		</html>`,
		});

		console.log(mail, "mail-----------------nodemailer");

		return Response.json({ message: "Success: email was sent" });

		// const { data, error } = await resend.emails.send({
		// 	// from: "onboarding@resend.dev",
		// 	from: "noreply@recenze.sk",
		// 	to: body.recipients,
		// 	subject: body.subject,
		// 	react: body.template,
		// });

		// if (error) {
		// 	console.log(error, "error-----------------resend");

		// 	return Response.json({ error }, { status: 500 });
		// }

		// console.log(data, "data-----------------resend");

		// return Response.json(data);
	} catch (error) {
		console.log(error, "error-----------------catch");
		return Response.json({ error }, { status: 500 });
	}
}

// https://resend.com/docs/dashboard/emails/send-test-emails

// Ak chcete otestovať, či sa vaše e-maily úspešne doručujú, môžete poslať e-mail na adresu:
// delivered@resend.dev

// Ak chcete otestovať, že poskytovateľ e-mailu príjemcu odmietol váš e-mail, môžete poslať e-mail na adresu:
// bounced@resend.dev

// Ak chcete otestovať, či sú vaše e-maily prijímané, ale označené ako spam, môžete poslať e-mail na adresu:
// complained@resend.dev

// https://resend.com/blog/top-10-email-deliverability-tips
// Tu je našich 10 najlepších tipov, ako sa dostať do doručenej pošty.

// Použite subdoménu
// Nastavte DMARC
// Priraďte adresy URL k doméne odosielateľa
// Vyhnite sa odkazu a otvorenému sledovaniu
// Udržujte e-maily malé a dostupné
// Nepoužívajte podobné domény
// Správne otestujte e-maily
// Udržujte čistý zoznam e-mailov
// Nepoužívajte e-maily bez odpovede
// Posielajte dôsledne
