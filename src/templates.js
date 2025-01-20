const helpDeskTemplate = `
    <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="max-width:580px;margin:30px auto;background-color:#ffffff">
      <tbody>
        <tr style="width:100%">
          <td>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation">
              <tbody style="width:100%">
                <tr style="width:100%">
                  <td align="center" data-id="__react-email-column" style="margin-top:30px;padding:30px"><img alt="logo recenze" height="57" src="http://recenze.sk.d.r6.wbsprt.com/logo.png" style="display:block;outline:none;border:none;text-decoration:none" width="39" /></td>
                </tr>
              </tbody>
            </table>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="border-bottom:1px solid #333">
              <tbody>
                <tr>
                  <td>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Dobrý deň,</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Potvrdzujeme prijatie vašej správy cez helpdesk na<!-- --> <a href="www.recenze.sk" style="color:#b45309;text-decoration-line:none;text-decoration:underline" target="_blank">www.recenze.sk</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746;font-weight:bolder">Naši pracovníci sa budú vašou požiadavkou zaoberať čo najskôr.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">V prípade, že ste žiadosť neposlali Vy, ignorujte prosím tento e-mail, prípadne nám napíšte na<!-- --> <a href="[[HELP_LINK]]" style="color:#b45309;text-decoration-line:none;text-decoration:underline" target="_blank">support@recenze.sk</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;color:#444746">Ďakujeme,<br />tím RECENZE</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
`;

export const templates = [{ name: "helpDeskTemplate", subject: "subjectHelpDesk", template: helpDeskTemplate }];
