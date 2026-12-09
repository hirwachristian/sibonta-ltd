/*
 * Shown only in very old browsers such as Internet Explorer, which cannot run this website.
 * Modern browsers ignore this file (it is loaded with <script nomodule>).
 * Written in old-style JavaScript (ES5) on purpose, so Internet Explorer can run it.
 */
(function () {
  var site = 'https://www.sibontafinance.com' + (window.location.pathname || '/');
  var root = document.getElementById('root') || document.body;

  function el(tag, style, text) {
    var e = document.createElement(tag);
    if (style) e.style.cssText = style;
    if (text) e.appendChild(document.createTextNode(text));
    return e;
  }

  document.body.style.cssText = 'margin:0;background:#F4F8FB;font-family:Segoe UI,Arial,sans-serif;color:#0F172A';
  while (root.firstChild) root.removeChild(root.firstChild);

  var page = el('div', 'max-width:640px;margin:40px auto;padding:0 16px');
  var card = el('div', 'background:#FFFDF7;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden');

  var head = el('div', 'background:#082E43;padding:22px 26px;border-bottom:4px solid #C27803');
  var logo = el('img', 'width:56px;height:56px;vertical-align:middle;background:#fff;border-radius:10px;margin-right:14px');
  logo.src = '/images/email-logo.png';
  logo.alt = '';
  head.appendChild(logo);
  head.appendChild(el('span', 'font-family:Georgia,serif;font-size:22px;font-weight:bold;color:#FFFDF7;vertical-align:middle', 'SIBONTA Finance Ltd'));
  card.appendChild(head);

  var body = el('div', 'padding:26px');
  body.appendChild(el('h1', 'margin:0 0 10px;font-family:Georgia,serif;font-size:24px;color:#082E43', 'Please update your browser'));
  body.appendChild(el('p', 'margin:0 0 14px;font-size:15px;line-height:1.6;color:#334155',
    'You are using Internet Explorer, which Microsoft no longer supports. It cannot display this website correctly. ' +
    'Please open it in Microsoft Edge, Google Chrome, Firefox or Safari.'));
  body.appendChild(el('p', 'margin:0 0 20px;font-size:15px;line-height:1.6;color:#334155;font-style:italic',
    'Ukoresha Internet Explorer, Microsoft itagikoresha. Ntishobora kwerekana uru rubuga neza. ' +
    'Turakwinginze urufungure muri Microsoft Edge, Google Chrome, Firefox cyangwa Safari.'));

  var edge = el('a', 'display:inline-block;background:#082E43;color:#FFFDF7;text-decoration:none;font-weight:bold;font-size:15px;padding:12px 20px;border-radius:8px;margin:0 8px 10px 0', 'Open in Microsoft Edge');
  edge.href = 'microsoft-edge:' + site;
  body.appendChild(edge);
  var chrome = el('a', 'display:inline-block;border:1px solid #082E43;color:#082E43;text-decoration:none;font-weight:bold;font-size:15px;padding:11px 20px;border-radius:8px;margin:0 0 10px', 'Download Google Chrome');
  chrome.href = 'https://www.google.com/chrome/';
  body.appendChild(chrome);

  var box = el('div', 'margin-top:18px;padding:16px 18px;background:#F4F8FB;border:1px solid #C9DFEA;border-left:4px solid #082E43;border-radius:10px;font-size:14px;line-height:1.8;color:#082E43');
  box.appendChild(el('div', 'font-weight:bold;margin-bottom:4px', 'You can still reach us / Mushobora kutuvugisha:'));
  box.appendChild(el('div', '', 'Phone / WhatsApp: +250 781 469 429'));
  box.appendChild(el('div', '', 'Email: sibontaf@gmail.com'));
  box.appendChild(el('div', '', 'Office: Diamond House, 2nd Floor, KK 15 Road, Kicukiro, Kigali'));
  body.appendChild(box);

  card.appendChild(body);
  page.appendChild(card);
  root.appendChild(page);
})();
