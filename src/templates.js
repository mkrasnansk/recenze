const helpDeskTemplate = `
    <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="max-width:580px;margin:30px auto;background-color:#ffffff">
      <tbody>
        <tr style="width:100%">
          <td>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation">
              <tbody style="width:100%">
                <tr style="width:100%">
                  <td align="center" data-id="__react-email-column" style="padding:30px;display:flex;flex-direction:column;gap:5px;justify-content:center;align-items:center"><svg style="width:25px;height:25px;border:1.5px solid #b45309" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="#b45309" stroke-width="1">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"></path>
                    </svg><svg style="width:25px;height:25px;border:1.5px solid #b45309" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="#b45309" stroke-width="1"></svg><svg style="width:25px;height:25px;border:1.5px solid #b45309" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="#b45309" stroke-width="1"></svg></td>
                </tr>
              </tbody>
            </table>
            <table align="center" width="100%" border="0" cellPadding="0" cellSpacing="0" role="presentation" style="padding:5px 20px 10px 20px">
              <tbody>
                <tr>
                  <td>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0">Dobrý deň,</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0">Potvrdzujeme prijatie vašej správy cez helpdesk na <a href="www.recenze.sk" style="color:#b45309;text-decoration-line:none;text-decoration:underline" target="_blank">www.recenze.sk</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0;font-weight:bolder">Naši pracovníci sa budú vašou požiadavkou zaoberať čo najskôr.</p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0">V prípade, že ste žiadosť neposlali Vy, ignorujte prosím tento e-mail, prípadne nám napíšte na <a href="[[HELP_LINK]]" style="color:#b45309;text-decoration-line:none;text-decoration:underline" target="_blank">support@recenze.sk</a></p>
                    <p style="font-size:14px;line-height:1.5;margin:16px 0">Ďakujeme,<br />tím RECENZE</p>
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
