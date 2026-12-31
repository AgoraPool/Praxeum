import type { Evidence } from './archiveType'

export const iceland: Evidence[] = [
  {
    id: 'iceland-ari',
    title: 'Íslendingabók · The Book of the Icelanders',
    kind: 'Historical document',
    author: 'Ari Þorgilsson, translated by Siân Grønlie',
    year: '1122–33',
    url: 'https://vsnr.org/wp-content/uploads/2021/11/IslKr.pdf#page=55',
    locator: 'Viking Society translation (2006), chapters III and V, printed pp. 5–7.',
    finding:
      'Ari describes common land set aside for the national assembly, the Alþing. After a fatal burning, relatives pursued a case locally and then at the Alþing. Fighting disrupted both hearings. Ari connects the dispute to reforms dividing Iceland into quarters and distributing seats on the Law Council.',
    limit:
      'Ari wrote generations after these events and names oral informants. His account shows how Icelanders remembered the need for common procedures. One violent dispute cannot tell us how often ordinary cases ended peacefully.',
    notes: ['iceland', 'courts', 'commons'],
  },
  {
    id: 'iceland-gragas',
    title: 'Grágás · Choosing and leaving a chieftain',
    kind: 'Historical document',
    author: 'Icelandic law collections, excerpts reproduced by Jesse L. Byock',
    year: '13th century',
    url: 'https://viking.ucla.edu/publications/articles/governmental_order.pdf#page=5',
    locator:
      'Grágás Ia, pp. 137, 140–141, quoted in Governmental Order in Early Medieval Iceland (1986), p. 22. Icelandic text in notes 11–13. See also p. 31 on courts.',
    finding:
      'A free farmer could choose a willing chieftain before witnesses and later change allegiance through specified procedures. The rule for leaving at the Alþing required joining another chieftain that day. This gave some households a way to change their representative while keeping their farm.',
    limit:
      'The linked study reproduces translated legal excerpts. Byock cautions that family loyalty, distance and wealth affected who could exercise the choice. Local farmers and chieftains still had to attend the spring assembly.',
    notes: ['iceland', 'courts', 'consent', 'monopoly'],
  },
  {
    id: 'iceland-friedman',
    title: 'Private Creation and Enforcement of Law: A Historical Case',
    kind: 'Paper',
    author: 'David D. Friedman',
    year: '1979',
    url: 'https://chicagounbound.uchicago.edu/jls/vol8/iss2/9/',
    locator:
      'Journal of Legal Studies 8(2), article 9, starting p. 399. Section IV, opening paragraphs and notes 34–35. Link opens the university citation record.',
    finding:
      'Friedman argues that an injured person could transfer a case to someone able to pursue it and collect compensation. The prospect of payment or reputation gave a powerful ally a reason to take on a weaker person’s claim. This is one mechanism for enforcement outside a central executive.',
    limit:
      'Friedman himself flags concentrated power as a threat to enforcement. A transferable claim may attract few takers if the defendant is too powerful, or leave the original victim with little of the award.',
    notes: ['iceland', 'courts', 'restitution', 'ancap'],
  },
  {
    id: 'iceland-sturlungs',
    title: 'The Age of the Sturlungs',
    kind: 'Historical study',
    author: 'Jesse L. Byock',
    year: '1986',
    url: 'https://viking.ucla.edu/publications/articles/age_of_the_sturlungs.pdf',
    locator:
      'Continuity and Change, pp. 27–30 on powerful families, 36–37 on armed levies and 38–40 on the Norwegian settlement.',
    finding:
      'Byock describes leading families seeking executive power and sometimes compelling farmers to fight. He interprets the agreements of 1262–64 with the Norwegian crown as a negotiated way to secure peace while retaining local legal practices. That complicates a simple story of competing protectors disciplined by free exit.',
    limit:
      'Byock also argues that saga writers focused heavily on elite violence and that local cooperation continued. His study challenges both an idealized market analogy and the claim that decentralized courts inevitably collapsed into chaos.',
    notes: ['iceland', 'defense', 'monopoly', 'courts'],
  },
]
