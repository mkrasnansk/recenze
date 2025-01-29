const registrationNewsLetterTemplate = `
 <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="max-width:580px;margin:30px auto;background-color:#ffffff">
      <tbody>
        <tr style="width:100%">
          <td>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="border-bottom:1px solid #333">
              <tbody>
                <tr>
                  <td>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Dobrý deň</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Sme nadšení, že vás môžeme privítať v našej komunite na<!-- --> <a href="www.recenze.sk" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">www.recenze.sk</a>. Vaša registrácia do nášho newslettera bola úspešne prijatá!</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746;font-weight:bolder">Pripravte sa na pravidelné aktualizácie, novinky a špeciálne ponuky! Ako prvých vás budeme informovať o najnovších správach a exkluzívnych akciách.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ak by ste chceli zrušiť svoju registráciu, môžete tak urobiť kliknutím na<!-- --> <a href="[[CANCEL_LINK]]" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">zrušiť registráciu</a>.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Na tento e-mail neodpovedajte, je odosielaný automaticky. Ak máte otázky, kontaktujte nás na<!-- --> <a href="[[HELP_LINK]]" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">support@recenze.sk</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ďakujeme, že ste sa prihlásili na odber nášho newslettera.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">S pozdravom,<br />tím RECENZE</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
`;
const registrationTemplate = `
 <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="max-width:580px;margin:30px auto;background-color:#ffffff">
      <tbody>
        <tr style="width:100%">
          <td>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="border-bottom:1px solid #333">
              <tbody>
                <tr>
                  <td>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Dobrý deň</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Vitajte na<!-- --> <a href="www.recenze.sk" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">www.recenze.sk</a>! Sme radi, že ste sa rozhodli pripojiť k našej komunite.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746;font-weight:bolder">Prosím, potvrďte svoju registráciu kliknutím na nasledujúci odkaz:</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746"><a href="[[CONFIRMATION_LINK]]" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">Potvrdiť registráciu</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ak ste sa neregistrovali na našej stránke, ignorujte tento e-mail.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Na tento e-mail neodpovedajte, je odosielaný automaticky. Ak máte otázky, kontaktujte nás na<!-- --> <a href="[[HELP_LINK]]" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">support@recenze.sk</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">S pozdravom,<br />tím RECENZE</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
`;
const preRegistrationTemplate = `
 <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="max-width:580px;margin:30px auto;background-color:#ffffff">
      <tbody>
        <tr style="width:100%">
          <td>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="border-bottom:1px solid #333">
              <tbody>
                <tr>
                  <td>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Dobrý deň,</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">S radosťou potvrdzujeme prijatie vašej pred-registrácie do nadchádzajúcej súťaže na<!-- --> <a href="www.recenze.sk" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">www.recenze.sk</a>.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746;font-weight:bolder">Buďte pripravení! Ako prvých vás budeme informovať o ďalších krokoch a dôležitých termínoch.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ak by ste chceli zrušiť svoju pred-registráciu, môžete tak urobiť kliknutím na<!-- --> <a href="[[CANCEL_LINK]]" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">zrušiť pred-registráciu</a>.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Na tento e-mail neodpovedajte, je odosielaný automaticky. Ak máte otázky, kontaktujte nás na<!-- --> <a href="[[HELP_LINK]]" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">support@recenze.sk</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ďakujeme, že ste sa rozhodli zúčastniť našej súťaže. Tešíme sa na vašu účasť!</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">S pozdravom,<br />tím RECENZE</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
`;
const helpDeskTemplate = `
<table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="max-width:580px;margin:30px auto;background-color:#ffffff">
      <tbody>
        <tr style="width:100%">
          <td>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="border-bottom:1px solid #333">
              <tbody>
                <tr>
                  <td>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Dobrý deň,</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Potvrdzujeme prijatie vašej správy cez helpdesk na<!-- --> <a href="www.recenze.sk" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">www.recenze.sk</a>.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746;font-weight:bolder">Naši pracovníci sa budú vašou požiadavkou zaoberať čo najskôr a budeme vás informovať o ďalších krokoch.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ak ste túto žiadosť neposlali vy, prosím ignorujte tento e-mail alebo nás kontaktujte na<!-- --> <a href="[[HELP_LINK]]" style="color:#71986b;text-decoration-line:none;text-decoration:underline" target="_blank">support@recenze.sk</a>.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ďakujeme, že ste sa obrátili na náš helpdesk. Sme tu, aby sme vám pomohli!</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">S pozdravom,<br />tím RECENZE</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
`;

export const templates = [
	{ name: "helpDeskTemplate", subject: "subjectHelpDesk", template: helpDeskTemplate },
	{ name: "preRegistrationTemplate", subject: "subjectPreRegistration", template: preRegistrationTemplate },
	{ name: "registrationTemplate", subject: "subjectRegistration", template: registrationTemplate },
	{
		name: "registrationNewsLetterTemplate",
		subject: "subjectRegistrationNewsLetter",
		template: registrationNewsLetterTemplate,
	},
];
