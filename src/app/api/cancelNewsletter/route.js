import { unsuscribeNewsletter } from "@/actions/db/newsletter/unsuscribeNewsletter";

export async function POST(request) {
	const body = await request.json();

	try {
		const res = await unsuscribeNewsletter(body);
		console.log(res);

		if (res.status === 200) {
			return Response.json({ status: 200 });
		} else {
			return Response.json({ error }, { status: 500 });
		}
	} catch (error) {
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
