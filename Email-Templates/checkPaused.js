const { generateAndSaveHTML, setupWatcher } = require("../Utils/generate.js");

const template = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Check Paused Outreach</title>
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
<h2 style="margin: 0 0 15px 0; font-weight: 600; letter-spacing: 0.025em;"><span style="color: {{{primaryColor}}};">SCHEDULED REMINDER</h2>
</td>
</tr>
</table>
</div> 
{{/has_logoLink}}  

<div style="background: white; border-radius: 12px; padding: 40px; position: relative; overflow: hidden;">

<div style="margin-bottom: 12px; padding: 24px; background-color: white; border-radius: 8px; color: #4b5563; font-family: Arial, Helvetica, sans-serif;">
<p style="margin: 0 0 16px 0; font-size: 1rem; line-height: 1.6;">
The following clients are currently paused for either email and/or call outreach: 
</p>

<ul style="font-family: Arial, Helvetica, sans-serif; padding-left: 20px; margin: 20px 0;">
{{#clientData_list}}
<li style="margin: 0 0 8px 0; font-size: 1rem; line-height: 1.6; color: #333333;">
<strong>{{companyName}}</strong>
</li>
{{/clientData_list}}
</ul>

<p style="margin: 0 0 16px 0; font-size: 1rem; line-height: 1.6;">
Please verify these clients are being addressed through appropriate escalation channels and kindly remove the pause status for each client when resolved.
</p>

<p style="margin: 0; font-size: 1rem;">
Thank you,<br>
<span style="font-weight: 500;">Automated AR System</span>
</p> 
</div>
</body>
</html>
`;

const data = {
  clientData_list: [
    { companyName: "Southern Ionics" },
    { companyName: "Bio Tech" },
  ],
  primaryColor: "#1856B9",
  has_logoLink: true,
  logoLink:
    "https://raw.githubusercontent.com/AliGetBrain/Logo-Storage/main/neurostructures_logoR_hd (1).png",
};

function regenerate() {
  generateAndSaveHTML(template, data, "check_paused");
}

setupWatcher(regenerate);
regenerate(); // Initial generation
