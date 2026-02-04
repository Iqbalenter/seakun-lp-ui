export function parseRichText(text) {
  // Bold: *teks*
  let parsed = text.replace(
    /\*([^*]+)\*/g,
    '<span class="font-bold">$1</span>'
  );

  // Red: ^teks^
  parsed = parsed.replace(
    /\^([^^]+)\^/g,
    '<span style="color:#FF5968" class="font-bold">$1</span>'
  );

  // ===== Placeholder HTML agar aman dari auto-link =====
  const placeholders = [];
  const makeToken = () => `__HTML_PLACEHOLDER_${placeholders.length}__`;

  // Mention: @username (& optional &link="...")
  parsed = parsed.replace(
    /@([\w.]+)(?:&link="([^"]+)")?/gi,
    (_, username, customLink) => {
      let href;
      if (customLink) {
        href = customLink;
      } else {
        href =
          username.toLowerCase() === 'seakun.id'
            ? 'https://www.seakun.id'
            : `https://www.seakun.id/${username}`;
      }
      if (!href.startsWith('http://') && !href.startsWith('https://')) {
        href = 'https://' + href;
      }
      const html = `<a href="${href}" class="text-[#07E7F7] font-semibold" target="_blank" rel="noopener noreferrer">@${username}</a>`;
      const token = makeToken();
      placeholders.push(html);
      return token;
    }
  );

  // Pola baru: #teks#link="URL"
  parsed = parsed.replace(
    /#([^#]+)#link="([^"]+)"/gi,
    (_, linkText, rawHref) => {
      let href = rawHref;
      if (!href.startsWith('http://') && !href.startsWith('https://')) {
        href = 'https://' + href;
      }
      const html = `<a href="${href}" class="text-[#07E7F7] font-semibold" target="_blank" rel="noopener noreferrer">${linkText}</a>`;
      const token = makeToken();
      placeholders.push(html);
      return token;
    }
  );

  // Pola lama: link&link="URL"  -> tampil sebagai (link)
  parsed = parsed.replace(/\blink&link="([^"]+)"/gi, (_, rawHref) => {
    let href = rawHref;
    if (!href.startsWith('http://') && !href.startsWith('https://')) {
      href = 'https://' + href;
    }
    const html = `<a href="${href}" class="text-[#07E7F7] font-semibold" target="_blank" rel="noopener noreferrer">(link)</a>`;
    const token = makeToken();
    placeholders.push(html);
    return token;
  });

  // Auto-link: https://, wa.me, seakun.id (bukan mention)
  parsed = parsed.replace(
    /\b(https?:\/\/[^\s.,!?]+|wa\.me\/[^\s.,!?]+|(?<!@)seakun\.id)([.,!?]?)/gi,
    (match, link, punctuation) => {
      let href = link.toLowerCase();
      if (href === 'seakun.id') {
        href = 'https://www.seakun.id';
      } else if (!href.startsWith('http')) {
        href = `https://${href}`;
      }
      const displayPunctuation = punctuation
        ? `<span class="text-[#07E7F7] font-semibold">${punctuation}</span>`
        : '';
      return `<a href="${href}" class="text-[#07E7F7] font-semibold" target="_blank" rel="noopener noreferrer">${link}</a>${displayPunctuation}`;
    }
  );

  // Bullet custom
  parsed = parsed.replace(
    /&bullet&/g,
    '<span class="w-[6px] h-[6px] bg-[#FFFFFF80] rounded-full mx-4 hidden md:inline-block"></span>'
  );

  // Kembalikan seluruh placeholder anchor
  placeholders.forEach((html, i) => {
    parsed = parsed.replace(`__HTML_PLACEHOLDER_${i}__`, html);
  });

  // Format per baris
  const lines = parsed.split('\n');
  let final = '';
  for (const line of lines) {
    if (line.trim().startsWith('- ')) {
      final += `<div class="ml-2">- ${line.trim().slice(2)}</div>`;
    } else {
      final += `<p>${line}</p>`;
    }
  }

  return final;
}
