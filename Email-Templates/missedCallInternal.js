const { generateAndSaveHTML, setupWatcher } = require("../Utils/generate.js");

const template = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Call Miss</title>
</head>

<body style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #1f2937; max-width: 800px; margin: 0 auto; padding: 40px 20px;">
{{#has_logoLink}}
<!-- Header -->
<div style="margin-bottom: 12px; background: white; border-color:{{{primaryColor}}}; border-bottom: 3px solid {{{primaryColor}}}; border-radius: 8px; text-align: center; font-family: Arial, Helvetica, sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td>
<div style="margin: 15px 0 0 0;">
<img src="{{logoLink}}" width="250" height="80" alt="Logo">
</div>
</td>
</tr>
<tr>
<td>
<h2 style="margin: 0 0 15px 0; font-weight: 600; letter-spacing: 0.025em;"><span style="color: {{{primaryColor}}};">3rd MISSED CALL</h2>
</td>
</tr>
</table>
</div> 
{{/has_logoLink}}  

<div style="background: white; border-radius: 12px; padding: 40px; position: relative; overflow: hidden;">
<div style="margin-bottom: 12px; padding: 24px; background-color: white; border-radius: 8px; color: #4b5563; font-family: Arial, Helvetica, sans-serif;">
<p style="margin: 0 0 16px 0; font-size: 1rem; font-weight: 500;">Hello,</p>

<p style="margin: 0 0 16px 0; font-size: 1rem; line-height: 1.6;">
We have made multiple attempts to reach <strong>{{contactCompanyName}}</strong> via telephone over the past several days. Unfortunately, our calls have not been answered and we have temporarily paused phone-based outreach. 
</p>

<p style="margin-bottom: 12px; font-size: 1rem;">
Kindly establish contact with this client to ensure they are aware of our continued efforts to connect regarding their account.
</p>

<p style="margin: 0; font-size: 1rem;">
Thank you,<br>
<span style="font-weight: 500;">Automated AR System</span>
</p>
</div>
</div>
</body>
</html>
`;

const data = {
  contactCompanyName: "Southern Ionics",
  primaryColor: "#1856B9",
  has_logoLink: true,
  logoLink:
    "https://raw.githubusercontent.com/AliGetBrain/Logo-Storage/main/neurostructures_logoR_hd (1).png",
};

function regenerate() {
  generateAndSaveHTML(template, data, "missed_call_internal");
}

setupWatcher(regenerate);
regenerate(); // Initial generation
