const { generateAndSaveHTML, setupWatcher } = require("../Utils/generate.js");

const template = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Call Summary</title>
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
<h2 style="margin: 0 0 15px 0; font-weight: 600; letter-spacing: 0.025em;"><span style="color: {{{primaryColor}}};">CALL SUMMARY</span></h2>
</td>
</tr>
</table>
</div> 
{{/has_logoLink}} 

<div style="background: white; border-radius: 12px; padding: 40px; position: relative; overflow: hidden;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto">

<!-- Client Info Card -->
<tr>
<td style="padding: 15px 20px 0 20px">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-radius: 6px;">
<tr>
<td style="padding: 20px">
<h2 style="color: {{primaryColor}}; margin: 0 0 15px 0; font-size: 18px; border-bottom: 1px solid #eeeeee; padding-bottom: 10px;">Client Details</h2>
<table cellpadding="0" cellspacing="0" border="0" width="100%">
<tr>
<td width="50%" style="vertical-align: top; padding-right: 10px">
<p style="margin: 0 0 5px 0;"><strong>Client:</strong></p>
<p style="margin: 0 0 10px 0; color: #333333">{{contactCompanyName}}</p>
<p style="margin: 0 0 5px 0;"><strong>Client Email:</strong></p>
<p style="margin: 0 0 10px 0; color: #333333">{{contactEmail}}</p>
</td>
<td width="50%" style="vertical-align: top; padding-left: 10px">
<p style="margin: 0 0 5px 0;"><strong>Phone #</strong></p>
<p style="margin: 0 0 10px 0; color: #333333">{{phoneNumber}}</p>
<p style="margin: 0 0 5px 0;"><strong>Call Date:</strong></p>
<p style="margin: 0 0 10px 0; color: #333333">{{ callDate}}</p>
</td>
</tr>
</table>
</td>
</tr>
</table>
</td>
</tr>

<!-- Call Summary Card -->
<tr>
<td style="padding: 15px 20px 0 20px">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-radius: 6px;">
<tr>
<td style="padding: 20px">
<h2 style="color: {{primaryColor}}; margin: 0 0 15px 0; font-size: 18px; border-bottom: 1px solid #eeeeee; padding-bottom: 10px;">Call Summary</h2>
<p style="margin: 0; line-height: 1.5; color: #333333">{{callSummary}}</p>
</td>
</tr>
</table>
</td>
</tr>

{{#has_escalationNotes}}
<!-- Escalations Card -->
<tr>
<td style="padding: 15px 20px 0 20px">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #fff8e1; border-radius: 6px; border-left: 4px solid #ff9800;">
<tr>
<td style="padding: 20px">
<h2 style="color: #ff9800; margin: 0 0 0 0; font-size: 18px; border-bottom: 1px solid #ffe0b2;">Escalations</h2>
</td>
</tr>
<tr>
<td style="padding: 0 20px 15px 20px">
<p style="margin: 0; line-height: 1.5; color: #333333">{{escalationNotes}}</p>
</table>
</td>
</tr>
{{/has_escalationNotes}}

<!-- Client Related Updates -->
{{#has_clientUpdates}}
<tr>
<td style="padding: 15px 20px 0 20px">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #fff8e1; border-radius: 6px; border-left: 4px solid #ff9800;">
<tr>
<td style="padding: 20px">
<h2 style="color: #ff9800; margin: 0 0 0 0; font-size: 18px; border-bottom: 1px solid #ffe0b2;">Client Updates</h2>
</td>
</tr>
<tr>
<td style="padding: 0 20px 15px 20px">
<p style="margin: 0; line-height: 1.5; color: #333333">{{clientUpdates}}</p>
</td>
</tr>
</table>
</td>
</tr>
{{/has_clientUpdates}}

<!-- Recording Link Card -->
<tr>
<td style="padding: 15px 20px 0 20px">
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-radius: 6px; margin-bottom: 20px;">
<tr>
{{#has_callRecordingLink}}
<td style="padding: 20px; text-align: center">
<h2 style="color: {{primaryColor}}; margin: 0 0 15px 0; font-size: 18px; border-bottom: 1px solid #eeeeee; padding-bottom: 10px;">Call Recording</h2>
<a href="{{callRecordingLink}}" target="_blank" style="display: inline-block; background-color: #f3f4f6; color: #1f2937;  border: 1px solid #d1d5db; text-decoration: none; padding: 10px 20px; border-radius: 4px; font-weight: bold;">Listen to Full Recording</a>
</td>
{{/has_callRecordingLink}}
</tr>
</table>
</td>
</tr>

</table>
</div>
</body>
</html>
`;

const data = {
  contactCompanyName: "New Age Medical",
  contactEmail: "accountspayable@newagemedical.com",
  callDate: "08/25/2025",
  phoneNumber: "314-221−5444",
  escalationNotes:
    "Need to call and talk to the CEO to get the correct contact information for his AP team. The CEO also requested to speak with a human",
  has_escalationNotes: true,
  callSummary:
    "New Age Medical has an outstanding invoice with a balance due of $4,391.10. The company's CEO mentioned that their finance team handles accounts payable and that we should contact them, but he did not provide a phone number or email for his AP team. We offered the email address accounting@nugensurgical.com for their finance team to contact.",
  clientUpdates:
    "The company's CEO mentioned that their finance team handles accounts payable and they should be contacted directly.",
  has_clientUpdates: true,
  callRecordingLink:
    "https://drive.google.com/file/d/1gIVAUxmRVLV_dbbfABkl61ssIltvKaMG/view?usp=drive_link",
  has_callRecordingLink: true,
  primaryColor: "#1856B9",
  has_logoLink: true,
  logoLink:
    "https://raw.githubusercontent.com/AliGetBrain/Logo-Storage/main/neurostructures_logoR_hd (1).png",
};

function regenerate() {
  generateAndSaveHTML(template, data, "call_summary");
}

setupWatcher(regenerate);
regenerate(); // Initial generation
