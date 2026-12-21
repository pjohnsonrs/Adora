// Emails each Adora application to you. Put your own address below.
var SEND_TO = "you@example.com";

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email)) return reply(false);
    var mail = {
      to: SEND_TO,
      replyTo: d.email,
      subject: "Adora application: " + clip(d.role) + " at " + clip(d.company),
      body: "Name: " + clip(d.name) + "\nEmail: " + clip(d.email) +
            "\nPhone: " + clip(d.phone) + "\nNote: " + clip(d.note)
    };
    var r = d.resume;
    if (r && /\.(pdf|docx?|txt)$/i.test(r.name) && r.data.length < 7100000) {
      mail.attachments = [Utilities.newBlob(Utilities.base64Decode(r.data), r.type || "application/octet-stream", r.name)];
    }
    MailApp.sendEmail(mail);
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  }
}
function clip(v) { return String(v || "").slice(0, 500); }
function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
