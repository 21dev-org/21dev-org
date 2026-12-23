import type { Figure } from './types';

const fetched = '2026-12-09';

export const figure: Figure = {
  slug: 'lloyd-fournier',
  name: 'Lloyd Fournier',
  group: 'wallet',
  tagline: '密碼學家，Frostsnap 共同創辦人兼 CTO，secp256kfun 的作者。',
  summary:
    'Lloyd Fournier（GitHub：LLFourn）是密碼學家，Frostsnap 的共同創辦人兼 CTO，也是 Frostsnap 軟體最初的開發者之一。作品包括 secp256kfun，以及談 adaptor signatures（一次性可驗證加密簽章）的論文。2019 年在 Scaling Bitcoin 談以 oblivious transfer 做 scriptless lotteries，2020 年在 Financial Crypto 發表海報，分析 Taproot 在 generic group model 下安全所需的雜湊函數條件。',
  roles: [
    {
      label: '共同創辦人、CTO 兼密碼學家',
      org: 'Frostsnap',
      current: true,
      source: {
        url: 'https://frostsnap.com/',
        quote: 'Lloyd Fournier CTO & Cryptographer Cofounder',
        fetched,
      },
    },
    {
      label: 'Frostsnap 軟體原始開發者之一',
      org: 'Frostsnap',
      asOf: '2025-06-17',
      source: {
        url: 'https://github.com/frostsnap/frostsnap/commit/5c5f0ff18d3e35d2e3e38e68c7d5d15faadfe06a.patch',
        quote:
          'This software was originally built by @musdom, @LLFOURN, @nickfarrow, and @evanlinjin as part of the Frostsnap team.',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2019',
      kind: 'publication',
      event: '在 Scaling Bitcoin 2019 發表〈Scriptless lotteries from oblivious transfer〉簡報。',
      source: {
        url: 'https://github.com/LLFourn/sb19-ot-lottery',
        quote: 'Slides for scaling bitcoin 2019 - Scriptless lotteries from oblivious transfer',
        fetched,
      },
    },
    {
      date: '2020',
      kind: 'publication',
      event:
        '在 Financial Crypto 2020 發表海報〈Taproot In The Generic Group Model〉，分析 Taproot 的雜湊函數安全需求。',
      source: {
        url: 'https://github.com/LLFourn/taproot-ggm',
        quote:
          'My poster for Financial Crypto 2020 analysing the hash function requirements for Taproot to be secure in the generic group model.',
        fetched,
      },
    },
  ],
  works: [
    { title: 'secp256kfun', url: 'https://github.com/LLFourn/secp256kfun', kind: 'software' },
    {
      title: 'One-Time Verifiably Encrypted Signatures A.K.A. Adaptor Signatures',
      url: 'https://github.com/LLFourn/one-time-VES',
      kind: 'paper',
    },
    {
      title: 'How to Make a Prediction Market on Twitter with Bitcoin',
      url: 'https://github.com/LLFourn/two-round-dlc',
      kind: 'paper',
    },
    { title: 'Frostsnap', url: 'https://github.com/frostsnap/frostsnap', kind: 'software' },
  ],
  links: [
    { label: 'GitHub（LLFourn）', url: 'https://github.com/LLFourn' },
    { label: 'X（@LLFourn）', url: 'https://x.com/LLFourn' },
  ],
  knowsAbout: [
    'Bitcoin',
    'Cryptography',
    'Schnorr signatures',
    'FROST',
    'Adaptor signatures',
    'Discreet Log Contracts',
    'Taproot',
  ],
};
