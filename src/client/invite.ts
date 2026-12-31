// Masaya davet: WhatsApp vb. ile link + kod paylaşımı; paylaşım yoksa panoya kopyalar.
export function joinLink(code: string): string {
  return `${location.origin}/m/${code}`;
}

export function tvLink(code: string): string {
  return `${location.origin}/tv/${code}`;
}

// true: paylaşıldı/kopyalandı, false: kullanıcı vazgeçti ya da olmadı
export async function shareInvite(code: string, toast: (m: string) => void): Promise<boolean> {
  const url = joinLink(code);
  // Kod mesajın içinde de yazsın: link açılmasa bile "Masaya Katıl"a elle girilebilir
  const text = `MASA'ya gel! Masa kodu: ${code}`;
  try {
    if (navigator.share) {
      await navigator.share({ title: 'MASA', text, url });
      return true;
    }
    await navigator.clipboard.writeText(`${text}\n${url}`);
    toast('Davet kopyalandı. Gruba yapıştır.');
    return true;
  } catch {
    return false;
  }
}
