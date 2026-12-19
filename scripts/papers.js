/**
 * Bitcoin Data Labs — research paper registry.
 * Single source for research.html and the unlisted brief (brief/) and deck (deck/).
 * Every number here must match the paper's abstract or its generated
 * numbers file; update both together when a new version goes up.
 *
 * `num` is our internal tracking number: never display it on a page.
 *
 * Add a paper: append an entry, render its cover (page 1, top) and one
 * key figure into assets/research/, and add a card to index.html #research.
 */
window.BDL_SERIES = {
    'bitcoin-software': {
        label: 'Open-source Bitcoin software',
        question: 'How does Bitcoin\'s open-source software reach the people who run it?',
        blurb: 'Bitcoin and its Lightning payment network run on open-source software that thousands of independent '
            + 'node operators and mining pools choose to install, configure and upgrade. Between 2024 and 2026 Bitcoin '
            + 'Core changed which transactions its nodes relay, and in 2026 every Lightning implementation disclosed '
            + 'security vulnerabilities. This series measures, from public gossip, the chain and node snapshots, how '
            + 'the network held up and who moved when the software changed.',
    },
};

window.BDL_PAPERS = [
    {
        id: 'ln-client-diversity',
        series: 'bitcoin-software',
        num: '01',
        question: 'Who fails?',
        title: 'Does Client Diversity Protect the Lightning Network?',
        subtitle: 'Evidence from the 2026 Core Lightning Shutdown',
        authors: 'Saurabh Kumar',
        arxiv: '2610.20952', version: 'v2', category: 'cs.CR', cross: 'cs.NI',
        date: '2026-10-21', firstDate: '2026-10-14',
        repo: 'https://github.com/bitcoindatalabs/ln-client-diversity',
        finding: 'The damage from a software failure depends on whether it reaches the network\'s hubs, not on how '
            + 'many nodes run the failing software.',
        summary: 'LND runs 80% of public Lightning nodes and 84% of public channel capacity. When Core Lightning\'s '
            + 'maintainers told operators who could not upgrade to disconnect on 26 August 2026, 22% of its nodes went '
            + 'dark overnight, yet reachability across the network fell by 7.8 percentage points, half the drop during a Tor '
            + 'denial-of-service wave that July. Diversity statistics that count nodes mislead; the number to track is '
            + 'which software the hubs run.',
        stats: [
            { value: '84%', label: 'of public channel capacity runs on one implementation, LND' },
            { value: '22%', label: 'of Core Lightning nodes went dark overnight, ten times the usual rate' },
            { value: '4×', label: 'more reachability lost if ACINQ\'s Eclair node fails alone than if all 619 routable CLN nodes do' },
        ],
        figure: {
            src: 'assets/research/ln-client-diversity-fig.png', width: 1540, height: 572,
            alt: 'Two stacked area charts, 2023 to 2026: LND\'s share of node capacity stays between 84% and 90%, while its share of public nodes falls from 91.8% to 84.2%.',
            caption: 'Share of public nodes (a) and of node capacity (b) by implementation, 2023–2026. LND\'s share of capacity has barely moved.',
        },
        cover: 'assets/research/ln-client-diversity-cover.jpg',
        related: [
            { name: 'The Summer Lightning Broke (a Little)', note: 'plain-language deep dive', url: 'https://bitcoindatalabs.github.io/deep-dives/analyses/2026-10-lightning-network-analysis/' },
            { name: 'Lightning Dashboard', note: 'the live network', url: 'https://lightning.bitcoindatalabs.org/' },
        ],
    },
    {
        id: 'ln-upgrade-dynamics',
        series: 'bitcoin-software',
        num: '02',
        question: 'Who patches?',
        title: 'Who Patches the Lightning Network?',
        subtitle: 'Evidence from Release Lines in Gossip, 2023–2026',
        authors: 'Saurabh Kumar',
        arxiv: '2610.30350', version: 'v1', category: 'cs.CR', cross: 'cs.NI',
        date: '2026-10-21', firstDate: '2026-10-21',
        repo: 'https://github.com/bitcoindatalabs/ln-upgrade-dynamics',
        finding: 'Lightning nodes patch on release and platform schedules, not when a security advisory is published.',
        summary: 'Gossip carries no software version, so whether operators act on advisories had never been measured. '
            + 'Matching the feature bits each node announces against every LND, Core Lightning, Eclair and LDK release '
            + 'reveals its release line. Across 814 daily snapshots from 2023 to 2026, the three largest LND upgrade '
            + 'waves came about a day after the Umbrel app store shipped a new version. For maintainers, the lever on '
            + 'the nodes that lag is the platforms that package their releases.',
        stats: [
            { value: '88 days', label: 'for half of LND nodes on an older line to upgrade after a release' },
            { value: '1 of 12', label: 'security disclosures we could test measurably sped up upgrades' },
            { value: '71%', label: 'of LND nodes exposed by Lightning Labs\' August 2026 disclosures still ran an affected release two months later' },
        ],
        figure: {
            src: 'assets/research/ln-upgrade-dynamics-fig.png', width: 1540, height: 704,
            alt: 'Daily upgrade counts for LND and Core Lightning nodes, 2024 to 2026, with spikes that follow Umbrel app-store releases.',
            caption: 'Upgrades per day, LND (top) and Core Lightning (bottom). Dashed lines mark upstream releases, triangles Umbrel app-store releases; the largest LND waves follow Umbrel.',
        },
        cover: 'assets/research/ln-upgrade-dynamics-cover.jpg',
        related: [
            { name: 'Does Client Diversity Protect the Lightning Network?', note: 'the client labels this paper builds on', url: '#ln-client-diversity' },
            { name: 'OSS App Stats', note: 'release cadence of Lightning implementations', url: 'https://bitcoindatalabs.github.io/oss-app-stats/' },
        ],
    },
    {
        id: 'ln-force-close-costs',
        series: 'bitcoin-software',
        num: '03',
        question: 'What does a force close cost?',
        title: 'What Does It Cost to Force-Close a Lightning Channel?',
        subtitle: 'Evidence from 974,000 Channel Closes, 2018–2026',
        authors: 'Saurabh Kumar',
        arxiv: '2611.16311', version: 'v1', category: 'cs.CR', cross: 'cs.NI',
        date: '2026-11-11', firstDate: '2026-11-11',
        repo: 'https://github.com/bitcoindatalabs/ln-force-close-costs',
        finding: 'Fee spikes do not bring waves of Lightning force closes, and a force close costs two to six times a cooperative close.',
        summary: 'We trace every public channel close and every force close found on-chain from January 2018 to October 2026, '
            + '973,581 closes, and follow each output to its spend. A force close costs 2\u20136 times a cooperative close in fees and '
            + 'locks the closer\'s balance for days, which outweighs the fees only in low-fee years. When fees are high, HTLC '
            + 'timeouts confirm late, yet since 2021 forwarding nodes lost only 38 payments. Anchor outputs became dust that '
            + 'third parties sweep and miners collect, so zero-fee commitments should be judged by how promptly payments resolve '
            + 'when fees spike.',
        stats: [
            { value: '973,581', label: 'Lightning channel closes traced on-chain, January 2018 to October 2026' },
            { value: '0.97×', label: 'force closes in a fee-spike week and the next, against the four weeks before' },
            { value: '38', label: 'payments lost by forwarding nodes to late HTLC timeouts since 2021' },
        ],
        figure: {
            src: 'assets/research/ln-force-close-costs-fig.png', width: 1276, height: 588,
            alt: 'Three panels: weekly median block fee rate on a log scale with fee-spike weeks marked, weekly public force closes per 1,000 open channels, and force closes around spikes relative to the four weeks before.',
            caption: 'Fee spikes and force closes. Force closes in the spike week and the week after were no higher than in the four weeks before.',
        },
        cover: 'assets/research/ln-force-close-costs-cover.jpg',
        related: [
            { name: 'What Does It Cost to Force-Close a Lightning Channel?', note: 'plain-language deep dive', url: 'https://bitcoindatalabs.github.io/deep-dives/analyses/2026-11-lightning-force-closes/' },
            { name: 'Does Client Diversity Protect the Lightning Network?', note: 'the client labels this paper uses', url: '#ln-client-diversity' },
        ],
    },
    {
        id: 'mempool-policy-adoption',
        series: 'bitcoin-software',
        num: '05',
        question: 'Who sets mempool policy?',
        title: 'Who Sets Bitcoin\'s Mempool Policy?',
        subtitle: 'Evidence from Blocks and Node Snapshots, 2024\u20132026',
        authors: 'Saurabh Kumar',
        arxiv: '2611.39760', version: 'v1', category: 'cs.CR', cross: 'cs.NI',
        date: '2026-11-29', firstDate: '2026-11-29',
        repo: 'https://github.com/bitcoindatalabs/mempool-policy-adoption',
        finding: 'Where a policy change paid and needed only a setting, miners moved first; the rules that protect Lightning '
            + 'channel exits paid almost nothing and reached half the hashrate 8 to 20 months after release.',
        summary: 'We date seven changes to Bitcoin Core\'s mempool policy of 2024\u20132026 for 22 mining pools across 124,395 '
            + 'blocks, with an estimator fixed before we ran it, and set them beside daily snapshots of reachable nodes. The '
            + 'answer depends on what a change offered pools. Half the hashrate mined sub-1 sat/vB transactions 43 days before '
            + 'Core\'s release, when no node relayed them by default, and they earned adopters a share of fees 42 times that '
            + 'of any other rule. The four rules that protect Lightning channel exits paid almost nothing and reached half the '
            + 'hashrate 8 to 20 months after release; 7 of the 8 pools grouped with AntPool by template similarity never '
            + 'adopted them. Large OP_RETURN outputs reached half the hashrate 7 months after Core allowed them, while 69% of '
            + 'nodes still did not relay them.',
        stats: [
            { value: '124,395', label: 'blocks from 22 mining pools, June 2024 to November 2026' },
            { value: '43', label: 'days before Core\'s release that half the hashrate mined sub-1 sat/vB transactions' },
            { value: '7 of 8', label: 'pools grouped with AntPool by template similarity never adopted the Lightning safety rules' },
        ],
        figure: {
            src: 'assets/research/mempool-policy-adoption-fig.png', width: 1540, height: 533,
            alt: 'Seven policy rules in three groups (fee floor, Lightning safety, data carrier), each with three dates on a 2024 to 2026 axis: Core\'s first release, the day half the hashrate mined it, and the day half of reachable nodes relayed it, with the share of fee income each rule paid adopting pools on the right.',
            caption: 'Three dates per rule: Core\'s first release, half the hashrate, half of reachable nodes. On the right, the share of fee income each rule paid adopting pools: 3.1% for the fee floor, at most 0.016% for the Lightning safety rules.',
        },
        cover: 'assets/research/mempool-policy-adoption-cover.jpg',
        related: [
            { name: 'Who Sets Bitcoin\'s Mempool Policy?', note: 'plain-language deep dive', url: 'https://bitcoindatalabs.github.io/deep-dives/analyses/2026-11-who-sets-mempool-policy/' },
            { name: 'What Does It Cost to Force-Close a Lightning Channel?', note: 'zero-fee exits that depend on these rules', url: '#ln-force-close-costs' },
        ],
    },
    {
        id: 'cold-storage-key-rotation',
        series: 'bitcoin-software',
        num: '07',
        question: 'When do holders rotate keys?',
        title: 'When Do Bitcoin Holders Rotate Their Keys?',
        subtitle: 'Evidence from Wallet Vulnerability Disclosures, 2013\u20132026',
        authors: 'Saurabh Kumar and Marisha Sahay',
        arxiv: '2612.21075', version: 'v1', category: 'cs.CR', cross: '',
        date: '2026-12-14', firstDate: '2026-12-14',
        repo: 'https://github.com/bitcoindatalabs/cold-storage-key-rotation',
        finding: 'Holders moved quickly under active theft, not detectably otherwise; single-key rotation took days and multisig longer while attackers swept day 0.',
        summary: 'When a wallet key-generation flaw is disclosed, patching software does not protect existing weak keys: holders must move coins on chain, and multisignature vaults require several signers. Using every Bitcoin transaction through block 978,255 (30 November 2026), we compare dormant spends matching each exposed script type and creation window against matched unexposed controls, checked with placebo dates. After the 2013 Android random-number alert, single-output sweeps of vulnerable-era keys rose 3.177-fold in Week 1. After the 2026 Coldcard drain, spends of vulnerable-era single-key outputs rose 4.349-fold, with a 30-day excess of 114,003.48 BTC, half moved by day 3 while attackers took 75.9% of what they swept on day 0. Counting transactions, 2-of-3 and 3-of-5 native-SegWit (P2WSH) vaults reached half their excess by days 5 and 6; no multisignature output was drained. Randstorm and the other 2023 disclosures without active theft moved no dormant outputs above our detection floors.',
        stats: [
            { value: '4.349\u00d7', label: 'Week-1 rise in vulnerable-era single-key spends after the 2026 Coldcard drain' },
            { value: '114,003.48', label: 'BTC 30-day excess in vulnerable-era P2WPKH (half moved by day 3; 0 multisig drained)' },
            { value: '5\u20136 days', label: 'median lag for 2-of-3 and 3-of-5 P2WSH vaults (vs day 0 for 75.9% of attacker sweeps)' },
        ],
        figure: {
            src: 'assets/research/cold-storage-key-rotation-fig.png', width: 1540, height: 508,
            alt: 'Four-panel daily event-time comparison of exposed versus matched control dormant spends around Android 2013, Milk Sad and Randstorm 2023, and Coldcard 2026: sharp Week-1 spikes under active theft in 2013 and 2026, flat paths in 2023.',
            caption: 'Daily dormant spends divided by baseline mean around four disclosures (log scale, Week 1 shaded): immediate spikes under active theft in 2013 and 2026, and no detectable rise after 2023 non-theft disclosures.',
        },
        cover: 'assets/research/cold-storage-key-rotation-cover.jpg',
        related: [
            { name: 'When Do Bitcoin Holders Rotate Their Keys?', note: 'plain-language deep dive', url: 'https://bitcoindatalabs.github.io/deep-dives/analyses/2026-12-when-holders-rotate-keys/' },
            { name: 'Coldcard RNG Investigation', note: 'live incident forensics dataset', url: 'https://bitcoindatalabs.github.io/key-rotation-data/events/coldcard-2026/docs/' },
            { name: 'Who Patches the Lightning Network?', note: 'software patching vs key rotation', url: '#ln-upgrade-dynamics' },
            { name: 'Do Bitcoin Holders Move Quantum-Exposed Coins?', note: 'companion study on quantum-exposed supply', url: '#pq-exposure-migration' },
        ],
    },
    {
        id: 'pq-exposure-migration',
        series: 'bitcoin-software',
        num: '04',
        question: 'Do holders move exposed coins?',
        title: 'Do Bitcoin Holders Move Quantum-Exposed Coins?',
        subtitle: 'Evidence from Key-Level Exposure and Flows, 2009\u20132026',
        authors: 'Saurabh Kumar and Marisha Sahay',
        arxiv: '2612.26891', version: 'v1', category: 'cs.CR', cross: '',
        date: '2026-12-16', firstDate: '2026-12-16',
        repo: 'https://github.com/bitcoindatalabs/pq-exposure-migration',
        finding: 'Stopping address reuse shrinks most exposed BTC without a soft fork; dormant coins stay a third of supply.',
        summary: 'A large quantum computer could derive a Bitcoin private key from its public key, and coins whose key is already on the ledger would be the first at risk. Assigning every output an exposure height under draft BIP 362 by key rather than address, we track the exposed stock and flows month by month from 2009 to November 2026 (within 0.009% of an independent key-level count). Through 30 November 2026, 7.24 million BTC (35.96% of supply) sat exposed at rest, up from 29.0% in January 2021, mostly in reused SegWit outputs exposed in place by other spends. Across 12 pre-registered milestone tests from 2024 to 2026, no increase in moves to fresh keys survives multiple-testing correction. In a descriptive post-cut check through 13 December 2026 after a U.S. government advisory and developer statements, the exposed stock fell by 878,277 BTC to 6.36 million BTC (31.59%), driven 92.2% by outputs of at least 100 BTC and 92.2% by reused hash-based formats, while 98.8% of P2PK stayed unspent.',
        stats: [
            { value: '7.24M BTC', label: 'exposed on 30 Nov 2026 (35.96% of supply; 73.3% reused)' },
            { value: '0 of 12', label: '2024\u20132026 milestones moved coins to fresh keys' },
            { value: '\u2212878,277', label: 'BTC drop, 1\u201313 Dec (92.2% reused \u2265100 BTC; 98.8% P2PK unspent)' },
        ],
        figure: {
            src: 'assets/research/pq-exposure-migration-fig.png', width: 1540, height: 506,
            alt: 'Monthly Bitcoin supply exposed at rest from 2009 to November 2026 stacked by script type, rising from 29.0% in January 2021 to 35.96% (7.24 million BTC) in November 2026, with reused SegWit outputs forming the largest share.',
            caption: 'Monthly Bitcoin supply exposed at rest under BIP 362 by script type, 2009\u2013November 2026. Reused hash-based formats (P2WPKH, P2PKH, P2SH, P2WSH) account for 73.3% of exposed BTC.',
        },
        cover: 'assets/research/pq-exposure-migration-cover.jpg',
        related: [
            { name: 'Do Bitcoin Holders Move Quantum-Exposed Coins?', note: 'plain-language deep dive', url: 'https://bitcoindatalabs.github.io/deep-dives/analyses/2026-12-do-holders-move-quantum-coins/' },
            { name: 'When Do Bitcoin Holders Rotate Their Keys?', note: 'companion study on wallet vulnerability rotation', url: '#cold-storage-key-rotation' },
        ],
    },
];

// arXiv-style BibTeX, built from the entry so the citation can't drift from the registry.
window.BDL_BIBTEX = function (p) {
    const keyMap = { 'cold-storage-key-rotation': 'kumar2026coldstorage', 'pq-exposure-migration': 'kumar2026pqexposure' };
    const key = keyMap[p.id] || ('kumar' + p.date.slice(0, 4) + p.id.replace(/^ln-/, '').replace(/-/g, ''));
    return [
        `@misc{${key},`,
        `  title         = {${p.title} ${p.subtitle.replace('–', '--')}},`,
        `  author        = {${p.authors}},`,
        `  year          = {${p.date.slice(0, 4)}},`,
        `  eprint        = {${p.arxiv}},`,
        `  archivePrefix = {arXiv},`,
        `  primaryClass  = {${p.category}},`,
        `  doi           = {10.48550/arXiv.${p.arxiv}},`,
        `  url           = {https://arxiv.org/abs/${p.arxiv}}`,
        `}`,
    ].join('\n');
};
