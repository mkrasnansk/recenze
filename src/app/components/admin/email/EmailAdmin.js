"use client";
import { useI18n } from "@/locales/client";
import { Button, Input } from "@headlessui/react";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useState } from "react";
import { SelectTemplates } from "./SelectTemplates";

export const EmailAdmin = () => {
	const t = useI18n();
	const { data: session, status } = useSession();
	const [template, setTemplate] = useState(null);
	const [subject, setSubject] = useState("");
	const [recipient, setrecipient] = useState(session?.user?.email);

	const render = useCallback(() => {
		const comp = { __html: template.template };

		return <div dangerouslySetInnerHTML={comp} />;
	}, [template]);

	useEffect(() => {
		if (template) {
			setSubject(t(`admin.templates.${template.subject}`));
		}
	}, [template]);

	const handleSend = async () => {
		// const templateHtml = ReactDOMServer.renderToStaticMarkup(<EmailTemplate firstName="Michal" />);

		const res = await fetch("/api/send", {
			method: "POST",
			body: JSON.stringify({
				recipients: recipient,
				subject: subject,
				template: template?.template,
			}),
		});
		console.log(res, "res----------------");
	};

	return (
		<div className="flex flex-col gap-4 items-center">
			<div className="mb-10">
				<SelectTemplates setTemplate={setTemplate} />
			</div>
			{!!template && <div className="p-10 border-2 border-primary-700 border-dotted">{render()}</div>}
			{!!template && (
				<Input
					type="text"
					placeholder="Subject"
					value={subject}
					onChange={(e) => setSubject(e.target.value)}
					className="w-96 p-2 rounded-sm border border-primary-700"
				/>
			)}
			{!!template && (
				<Input
					type="text"
					placeholder="Recipient"
					value={recipient}
					onChange={(e) => setrecipient(e.target.value)}
					className="w-96 p-2 rounded-sm border border-primary-700"
				/>
			)}
			<div>
				<Button type="button" onClick={handleSend} className="bg-primary-800 text-secondary-200 px-4 py-2 rounded ">
					Send to admin
				</Button>
			</div>
		</div>
	);
};
