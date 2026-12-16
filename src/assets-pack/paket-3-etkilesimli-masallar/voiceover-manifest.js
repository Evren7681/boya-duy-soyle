/**
 * Boya Duy Söyle — Paket 3: Seslendirme Manifestosu Üreticisi
 * Dosya: src/assets-pack/paket-3-etkilesimli-masallar/voiceover-manifest.js
 *
 * İleride stüdyo / TTS ses kayıtları eklendiğinde 20 masalın tüm repliklerini
 * benzersiz `audio_id` anahtarlarıyla JSON veya CSV olarak dışa aktarır.
 */

import { PLAYABLE_TALES_20 } from './playable-tales-20.js';

/**
 * 20 masalın tüm sayfa anlatımlarını (3-4 yaş & 5-7 yaş), hotspot kalıplarını ve
 * karar yanıtlarını yapılandırılmış seslendirme listesi olarak döndürür.
 */
export function buildVoiceoverManifest() {
  /** @type {{ audio_id: string, tale_id: string, kind: string, character: string, tone: string, tr_text: string, en_text: string }[]} */
  const rows = [];

  for (const tale of PLAYABLE_TALES_20) {
    rows.push({
      audio_id: `${tale.audioPrefix}_title`,
      tale_id: tale.id,
      kind: 'title',
      character: 'narrator',
      tone: tale.voiceDirection,
      tr_text: tale.titleTr,
      en_text: tale.titleEn,
    });

    tale.pages.forEach((page, idx) => {
      rows.push({
        audio_id: `${tale.audioPrefix}_p${idx + 1}_mini`,
        tale_id: tale.id,
        kind: 'page_age34',
        character: 'narrator',
        tone: tale.voiceDirection,
        tr_text: page.age34Tr,
        en_text: page.age34En,
      });
      rows.push({
        audio_id: `${tale.audioPrefix}_p${idx + 1}_big`,
        tale_id: tale.id,
        kind: 'page_age57',
        character: 'narrator',
        tone: tale.voiceDirection,
        tr_text: page.age57Tr,
        en_text: page.age57En,
      });
    });

    tale.hotspots.forEach((hs) => {
      rows.push({
        audio_id: `${tale.audioPrefix}_hs_${hs.id}`,
        tale_id: tale.id,
        kind: 'hotspot',
        character: 'bobo',
        tone: tale.isBedtime ? 'fısıltılı, çok yavaş' : 'meraklı, neşeli',
        tr_text: hs.reactionTr,
        en_text: hs.enChunk,
      });
    });

    tale.choices.forEach((ch) => {
      rows.push({
        audio_id: `${tale.audioPrefix}_ch_${ch.id}`,
        tale_id: tale.id,
        kind: 'choice_reply',
        character: 'bobo',
        tone: tale.isBedtime ? 'yumuşak ninni tonu' : 'gururlu, sıcak',
        tr_text: ch.replyTr,
        en_text: ch.replyEn,
      });
    });
  }

  return rows;
}

function escapeCsvCell(val) {
  const s = String(val ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function exportVoiceoverCsv() {
  const rows = buildVoiceoverManifest();
  const header = ['audio_id', 'tale_id', 'kind', 'character', 'tone', 'tr_text', 'en_text'];
  const lines = [
    header.join(','),
    ...rows.map((r) => header.map((k) => escapeCsvCell(r[k])).join(',')),
  ];
  return lines.join('\n');
}

if (typeof window !== 'undefined') {
  window.BDS_VOICEOVER_MANIFEST = {
    buildVoiceoverManifest,
    exportVoiceoverCsv,
  };
}
