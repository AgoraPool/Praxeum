export const moneyExamples: Record<string, string> = {
  'Money.deposit_creation':
    'A bank owns $900 and owes $830, leaving $70 for its owners. It lends a florist $50 by crediting her account. The loan brings assets to $950 and her deposit brings debts to $880. The difference stays $70. A later default could change that.',
  'Money.export_threshold':
    'A gold coin buys 24 silver coins at home. Shipping it abroad costs three silver coins. A foreign offer of 27 leaves exactly 24 after shipping, so the seller breaks even. At 28 the seller keeps 25. The first profitable whole-coin offer is one above the combined cost.',
  'Money.withdrawal_gap':
    'Customers can claim $240 from a bank with $90 in cash. A customer withdraws $60. Claims fall to $180 and cash falls to $30. The amount beyond cash reserves stays $150. This calculation assumes no new borrowing or asset sales during the withdrawal.',
  'Money.vault_coverage':
    'A vault owes customers 48 grams of silver. With 47 grams on hand it can meet a request for 46, yet a request for all 48 defeats it. Holding 48 covers every possible request up to the total owed. This guarantee relies on the vault alone.',
  'Money.clearing':
    'River Bank owes Hill Bank $72 today. Hill owes River $45. They agree to cancel the matching $45 in each direction. River sends $27 and Hill sends nothing. At least one direction always clears to zero under this arrangement. Equal bills would leave both at zero.',
  'Money.pooling':
    'Two branches hold $65 and $15. Customers request $40 from the first and $35 from the second. An immediate, costless transfer of $20 leaves the branches with $45 and $35, enough for both. If requests totaled $81, no division of their $80 could work.',
  'Money.nominal_loss':
    'A voucher worth $18 buys six kilograms of rice at $3 per kilogram. At $4 it buys four and a half kilograms. The comparison allows fractional kilograms and keeps the voucher’s face value fixed. It shows the loss in rice purchasing power alone.',
  'Money.debtor_gain':
    'A tailor owes $120 and is owed $40, both fixed. When cloth rises from $2 to $4 a metre, the debt shrinks from 60 metres to 30. The incoming payment shrinks from 20 metres to ten. The tailor gains 20 metres on balance, before changes in earnings.',
  'Money.basket':
    'Rent rises from $700 to $725 while fuel falls from $4 to $3 per litre. A household buying 18 litres saves $18 on fuel and pays $25 more in rent. Its bill rises $7. Keeping exactly 25 litres in the basket instead would make the two changes cancel.',
  'Money.unit_change':
    'A student with $23 can buy four $5 lunches. A fifth costs $25. Express everything in cents and the budget becomes 2,300, four lunches cost 2,000 and five cost 2,500. Multiplying both budget and prices by 100 leaves the same quantities within reach.',
  'Money.rent_unique':
    'A lease pays $84 every year forever. At a fixed 7% annual rate, $1,200 earns exactly $84 each year. A second valuation of $1,300 would earn $91 at that rate. Only one principal can match the rent exactly once the positive rate is specified.',
  'Money.gross_return':
    'A basket costs $100 today. If its price rises 20%, buying 10% more than one basket next year costs 1.10 times $120, or $132. Adding the two percentage changes would suggest $130. The extra $2 covers the price increase on the additional tenth of a basket.',
  'Money.technique_reversal':
    'A pays $100 now and $168 in two years. B pays $260 after one year. Reinvest early payments until year two. At 10%, A finishes ahead, $289 to $286. At 30%, B wins $338 to $337. At 50%, A wins $393 to $390. These particular payment schedules switch rank twice.',
  'Money.carry_cost':
    'A trader buys 20 crates at $6 each and pays $15 for storage. Three spoil. Selling 17 at $8 brings $136 against $135 spent. Equivalently, value all 20 at $160 and charge $24 for the lost crates. Either calculation leaves $1 before any other costs.',
  'Money.storage_balance':
    'An orchard harvests 360 pears and sets aside 140 for winter. That leaves 220 to sell now. If 12 stored pears rot, the winter sale can include 128. Counting 220 sold early, 128 sold later and 12 lost accounts for the entire harvest without assigning any prices.',
  'Money.tax_cut':
    'A flat 40% tax on $900 collects $360. At 30%, collecting the same $360 requires $1,200 of taxable income. That is an increase of one third. Even growth to $1,100 would yield only $330. The arithmetic leaves open how taxpayers respond to the cut.',
  'Money.replacement':
    'A courier starts with 32 identical bikes. Five wear out and four new ones arrive, leaving 31. Buying five would restore the original fleet and a sixth would expand it. This counts working bikes and assumes no other additions or losses during the period.',
  'Money.spare_capacity':
    'A crane is available for 40 hours this week. Private builders have booked 29, leaving 11 for a public pier repair. A ten-hour repair fits. A twelve-hour repair would require changing at least one booking or finding another hour of capacity. The schedule says nothing about which job matters more.',
  'Money.seniority':
    'A café closes owing a lender $600. If the equipment sells for $850, the lender takes $600 first and the owner keeps $250. At a sale price of $480, the lender receives all $480 and the owner gets zero. Neither party can collect the shortfall from an outside guarantor.',
  'Money.deadline':
    'A printer has nine hours before pickup. Binding takes four hours and can begin only after printing finishes. That leaves five hours for printing. A five-hour print run finishes just in time. A six-hour run misses pickup by an hour unless the production schedule changes.',
  'Money.early_options':
    'A family receives 14 meal tickets today and wants nine for next week. If tickets keep their value, it can use five now and save nine. It could also save all 14. The ability to divide the tickets does not tell us whether the family values earlier delivery.',
}
