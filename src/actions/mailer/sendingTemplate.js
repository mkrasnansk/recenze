import nodemailer from "nodemailer";

export const sendingTemplate = async (body) => {
	const username = process.env.NODE_EMAIL_USERNAME;
	const password = process.env.NODE_EMAIL_PASSWORD;
	const myEmail = process.env.NODE_PERSONAL_EMAIL;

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
	} catch (error) {
		return { error, status: 500 };
	}
};
