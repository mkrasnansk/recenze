import nodemailer from "nodemailer";

export const sendingTemplate = async (body) => {
	const username = process.env.NODE_EMAIL_USERNAME;
	const password = process.env.NODE_EMAIL_PASSWORD;
	const SALT = process.env.CANCEL_TOKEN_SALT;
	const ENV = process.env.ENVIROMENT;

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
                       <table>
					    	<tr>
              					<td>
					    			${body.template}
							 	</td>
              				</tr>
							<tr>
              					<td>
									<table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation">
              							<tbody>
              							  <tr>
              							    <td>
              							      <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Zrušiť svoju registráciu, môžete kliknutím na<!-- --> <a href="${ENV !== "development" ? "https://recenze.sk/cancel?token=lt" + SALT + "." + body.recipients : "http://localhost:3000/cancel?token=lt" + SALT + "." + body.recipients}" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">zrušiť registráciu</a>.</p>
              							    </td>
              							  </tr>
              							</tbody>
            						</table>
							 	</td>
              				</tr>
            			</table>
                    </body>
                </html>`,
		});
	} catch (error) {
		return { error, status: 500 };
	}
};
