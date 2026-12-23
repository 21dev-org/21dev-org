import type { Figure } from './types';

const fetched = '2026-12-09';
const ML = 'https://mailing-list.bitcoindevs.xyz/bitcoindev';

export const figure: Figure = {
  slug: 'eric-voskuil',
  name: 'Eric Voskuil',
  group: 'core',
  tagline: 'Libbitcoin 的維護者，《Cryptoeconomics》一書的作者。',
  summary:
    'Eric Voskuil 是 Libbitcoin 專案的維護者，著有《Cryptoeconomics》，CryptoEcon 2020 課程即以這本書為內容。Eric Voskuil 也在 bitcoin-dev 郵件列表參與協定討論：2015 年有人建議把共識關鍵程式碼從 Bitcoin Core 拆成獨立函式庫時，指出 Libbitcoin 早已做出 libbitcoin-consensus；2016 年則質疑節點為何需要支援 BIP 151。',
  roles: [
    {
      label: '維護者、作者',
      org: 'Libbitcoin',
      current: true,
      source: {
        url: 'https://libbitcoininstitute.org/',
        quote:
          'Libbitcoin Project maintainer and leading expert on Cryptoeconomics. Eric Voskuil - Maintainer, Author',
        fetched,
      },
    },
    {
      label: '《Cryptoeconomics》作者',
      asOf: '2020',
      source: {
        url: 'https://cryptoecon.org/',
        quote: 'Content is based on Cryptoeconomics by Eric Voskuil',
        fetched,
      },
    },
  ],
  timeline: [
    {
      date: '2015-03-25',
      kind: 'work',
      event:
        '回覆 Peter Todd「把共識關鍵程式碼移出 Bitcoin Core、做成獨立 libconsensus 函式庫」的建議時，指出 libbitcoin-consensus 已經完成。',
      source: {
        url: `${ML}/55126C20.5000109@voskuil.org/`,
        quote:
          'Peter Todd wrote: > So stop wasting your time. Help get the consensus critical code out of > Bitcoin Core and into a stand-alone libconsensus library... done https://github.com/libbitcoin/libbitcoin-consensus',
        fetched,
      },
    },
    {
      date: '2016-06-28',
      kind: 'publication',
      event:
        '在 bitcoin-dev 郵件列表對 BIP 151 的理由提出疑問，詢問 libbitcoin 等節點為何要支援它。',
      source: {
        url: `${ML}/1E86A00F-0609-4DBC-9543-94AE04CC13C9@voskuil.org/`,
        quote: "I'm trying to understand why libbitcoin (or any node) would want to support it.",
        fetched,
      },
    },
    {
      date: '2020',
      kind: 'event',
      event: 'CryptoEcon 2020 課程的內容以其著作《Cryptoeconomics》為本。',
      source: {
        url: 'https://cryptoecon.org/',
        quote: 'Content is based on Cryptoeconomics by Eric Voskuil',
        fetched,
      },
    },
  ],
  works: [
    {
      title: 'Cryptoeconomics',
      url: 'https://voskuil.org/cryptoeconomics/index.html',
      kind: 'book',
    },
    { title: 'Libbitcoin', url: 'https://github.com/libbitcoin', kind: 'software' },
  ],
  links: [
    { label: '個人網站 voskuil.org', url: 'https://voskuil.org/' },
    { label: 'GitHub（evoskuil）', url: 'https://github.com/evoskuil' },
  ],
  knowsAbout: ['Bitcoin', 'Libbitcoin', 'Cryptoeconomics', 'Bitcoin consensus'],
};
