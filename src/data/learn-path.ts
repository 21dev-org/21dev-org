/**
 * The one learning path, shown on the homepage, /learn/ and the 學習 menu.
 * Edit here; all three follow.
 */
export interface PathStage {
  step: string;
  title: string;
  desc: string;
  href: string;
  articles: { title: string; href: string }[];
}

export const learnPath: PathStage[] = [
  {
    step: '01',
    title: '入門',
    desc: '比特幣是什麼、怎麼運作、錢包與安全。',
    href: '/learn/basics/',
    articles: [
      { title: '什麼是比特幣？', href: '/learn/basics/what-is-bitcoin/' },
      { title: '比特幣如何運作', href: '/learn/basics/how-bitcoin-works/' },
      { title: '錢包使用指南', href: '/learn/basics/wallet-guide/' },
      { title: '安全基礎', href: '/learn/basics/security-basics/' },
    ],
  },
  {
    step: '02',
    title: '協定',
    desc: '金鑰、UTXO、交易、區塊與挖礦。',
    href: '/learn/intermediate/',
    articles: [
      { title: '金鑰與地址', href: '/learn/intermediate/keys-and-addresses/' },
      { title: 'UTXO 是什麼？', href: '/learn/intermediate/utxo-model/' },
      { title: '區塊與區塊鏈', href: '/learn/intermediate/blockchain/' },
      { title: '挖礦與共識', href: '/learn/intermediate/mining/' },
    ],
  },
  {
    step: '03',
    title: '進階',
    desc: '簽章、Script、Taproot 與隱私。',
    href: '/learn/advanced/',
    articles: [
      { title: '數位簽章', href: '/learn/advanced/digital-signatures/' },
      { title: 'Script 語言', href: '/learn/advanced/script-language/' },
      { title: 'Taproot 升級', href: '/learn/advanced/taproot/' },
      { title: '靜默支付', href: '/learn/advanced/silent-payments/' },
    ],
  },
  {
    step: '04',
    title: '閃電網路',
    desc: '支付通道、HTLC、路由與 LSP。',
    href: '/learn/lightning/',
    articles: [
      { title: '閃電網路基礎', href: '/learn/lightning/basics/' },
      { title: '支付通道', href: '/learn/lightning/channels/' },
      { title: 'HTLC 入門', href: '/learn/lightning/htlc/' },
      { title: '路由入門', href: '/learn/lightning/routing/' },
    ],
  },
];
