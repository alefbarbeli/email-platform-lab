const collapseConsecutiveBreaks = (html) => html.replace(/(<br\/?>(\s|&nbsp;)?){2,}/gi, '<br />');
const stripUnsafeStyles = (html) => html.replace(/style="[^"]*(expression|behavior)[^"]*"/gi, '');
const normalizeParagraphs = (html) => html.replace(/<p>(\s|&nbsp;)*<\/p>/gi, '<p style="margin:0;">&nbsp;</p>');
const trimOfficeComments = (html) => html.replace(/<!--\[if gte mso\s+9\][\s\S]*?<!\[endif\]-->/gi, (match) => match.trim());

function sanitizeHtml(html) {
  let result = html;
  result = collapseConsecutiveBreaks(result);
  result = normalizeParagraphs(result);
  result = stripUnsafeStyles(result);
  result = trimOfficeComments(result);
  return result;
}

function demo() {
  const before = `
    <p style="margin:12px;behavior:url(#default#VML);">&nbsp;</p><br><br>
    <p>Reset code: 123456</p>
    <!--[if gte mso 9]>
      <p>Extra Word spacing</p>
    <![endif]-->
  `;
  const after = sanitizeHtml(before);
  console.log('Before:\n', before);
  console.log('After:\n', after);
}

if (require.main === module) {
  demo();
}

module.exports = { sanitizeHtml };
