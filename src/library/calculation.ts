import type { Article } from './types'

export const calculation: Article[] = [
  {
    id: 'calculation',
    title: 'What can a price tell a planner?',
    summary:
      'Two ways to build a bridge explain the economic calculation problem and the limits of prices.',
    topic: 'Economics',
    level: 'Beginner',
    kind: 'Explainer',
    tags: ['Economic calculation', 'ECP', 'Prices', 'Mises', 'Hayek', 'Socialism', 'Opportunity cost'],
    answer:
      'Prices let people compare plans that use different resources. The economic calculation problem asks how a society could make those comparisons if it abolished trade in the means of production.',
    sections: [
      {
        heading: 'One bridge, two designs',
        paragraphs: [
          'A village has decided to build a footbridge. Two designs last equally long and carry the same load. For a simple example, suppose the only differences are the steel and skilled labor needed for each section. Design A takes four steel beams and three hours of work. Design B takes two beams and five hours.',
          'An engineer can tell us that both designs are safe. A stock count can tell us that the village has enough steel for either one. Choosing A would save two hours, but another project would have to give up two beams. Which sacrifice is smaller?',
          'Suppose a beam costs $10 and an hour of work costs $20. The materials and labor for A cost $40 plus $60, or $100. For B they cost $20 plus $100, or $120. Now suppose demand from a nearby rail project pushes the price of a beam to $30. A now costs $180 and B costs $160. The cheaper design has changed even though the engineering has stayed exactly the same.',
        ],
      },
      {
        heading: 'How news travels through a price',
        paragraphs: [
          'The builder may never hear about the railway. A new quote from a supplier is enough to prompt a second look at design B. The builder knows something the railway manager may never learn, namely how to save two beams on this particular bridge.',
          'Friedrich Hayek illustrated this division of knowledge with tin. A new use for tin or a loss of supply can push up its price. People who use tin then have a reason to search for substitutes. Each can act on detailed knowledge of local conditions without learning the whole story behind the price change. [1]',
          'A price can leave important facts out. If the railway needs the steel for only one week, calling the supplier might reveal a third option. The village could delay work and still use design A.',
        ],
      },
      {
        heading: 'Where Mises starts his objection',
        paragraphs: [
          'Ludwig von Mises asked what happens if one owner controls all the factories, land and equipment in an economy. The owner can still count beams, keep payroll records and let households buy bread. But independent owners no longer trade the steel mills and their equipment with one another. Where would the prices used to compare rival investments come from? [2]',
          'The challenge grows as we trace the bridge back through the economy. Should a mill expand? Should the electricity needed for that expansion go to a fertilizer plant instead? A list of feasible projects can be very long. The opportunity cost of a choice is the value of the best alternative given up. Mises argued that bids from competing owners give producers a practical way to estimate these costs in money. [2]',
        ],
      },
      {
        heading: 'Could a planning board make its own prices?',
        paragraphs: [
          'Economist Oskar Lange proposed a trial process. Give managers accounting prices, observe shortages and surpluses, then raise prices for goods in short supply and lower them for goods piling up. This gives a planner a way to revise the numbers. A harder question is how to evaluate a proposed new mill before anyone has orders or stocks to observe. [3]',
          'The village also has to decide who should have access to the bridge. A low construction bill cannot settle that question. A poor neighborhood might benefit greatly even if its residents could pay little in tolls. Mises himself warned that money cannot measure every value people care about. [4]',
          'Keep three questions separate when you hear a claim about planning. Can we build it? What else could we do with the resources? Who gets to decide which outcomes matter? The bridge calculation answers part of the second question once prices and the goal are given.',
        ],
      },
    ],
    sources: [
      {
        author: 'F. A. Hayek',
        title: 'The Use of Knowledge in Society',
        year: '1945',
        url: 'https://www.econlib.org/library/Essays/hykKnw.html',
        note: 'Section V develops the example of a change in the scarcity of tin.',
      },
      {
        author: 'Ludwig von Mises',
        title: 'Economic Calculation in the Socialist Commonwealth',
        year: '1920',
        url: 'https://mises.org/online-book/economic-calculation-socialist-commonwealth/3-economic-calculation-socialist-commonwealth',
        note: 'Section 3 explains the role of ownership and exchange in pricing production goods.',
      },
      {
        author: 'Allin Cottrell and W. Paul Cockshott',
        title: 'Calculation, Complexity and Planning',
        year: '1993',
        url: 'https://users.wfu.edu/cottrell/socialism_book/calculation_debate.pdf',
        note: 'Section 3 reviews Lange’s trial process and the Austrian responses. PDF.',
      },
      {
        author: 'Ludwig von Mises',
        title: 'The Nature of Economic Calculation',
        year: '1920',
        url: 'https://mises.org/online-book/economic-calculation-socialist-commonwealth/2-nature-economic-calculation',
        note: 'Section 2 of the same essay discusses the limits of monetary comparison.',
      },
    ],
    related: ['ecp', 'calculation-debate', 'cybersyn', 'walmart'],
  },
  {
    id: 'cybersyn',
    title: 'Did Cybersyn solve the calculation problem?',
    summary:
      'Chile’s telex network helped during a crisis. What does that establish about planning investment?',
    topic: 'Economics',
    level: 'Academic',
    kind: 'Critique',
    tags: [
      'Cybersyn',
      'Chile',
      'Economic calculation',
      'ECP',
      'Knowledge',
      'Cybernetics',
      'Socialism',
      'Mises',
      'Hayek',
      'Stafford Beer',
    ],
    answer:
      'Cybersyn showed how a public network could mobilize dispersed knowledge. Its use during a transport crisis offers little evidence about how to value rival capital investments without markets for production goods.',
    sections: [
      {
        heading: 'What would count as a solution?',
        paragraphs: [
          'Imagine a government that can locate every spare truck by noon. By evening it can route essential supplies past a transport disruption. Has it also learned whether next year’s investment should go into trucks, railway sidings or cold storage?',
          'The economic calculation problem, as Mises posed it, concerns the second decision under common ownership of the means of production. He argued that independent exchange of production goods creates monetary prices against which competing uses can be appraised. Abolishing those exchanges removes that particular basis for calculation. A stronger proposition, that every alternative procedure must fail on any reasonable standard of performance, needs an additional argument. [1]',
          'Hayek’s knowledge problem concerns who possesses the changing information needed to make decisions, how much of it can be communicated and how people can act on the rest. A public network might improve the use of dispersed knowledge even if its capital budgeting remained unchanged. This distinction matters for interpreting Chile’s experience. [2]',
        ],
      },
      {
        heading: 'The system and its historical setting',
        paragraphs: [
          'In 1971 Fernando Flores, an engineer at Chile’s state development agency, invited British cybernetician Stafford Beer to help manage the growing nationalized sector under Salvador Allende. The design sought to preserve a degree of autonomy within enterprises while giving officials a timely view of problems spanning several plants. Historian Eden Medina reconstructs the political and technical tensions behind that aim. [3] [4]',
          'Cybernet linked sites by telex. Cyberstride was designed to detect unusual movements in production indicators. CHECO was an economic simulation project. A prototype operations room presented information for discussion. These components reached different stages of development. A photograph of the operations room can give a misleading impression of how much of the proposed system was working at once. [4]',
          'In October 1972 a strike by truck owners disrupted supplies. The government expanded its use of the telex network to respond to emergencies and help maintain distribution. Beer estimated traffic at 2,000 messages a day during the strike. Message volume documents the intensity of communication. It gives no direct measure of the additional goods delivered or the losses avoided. The military coup of September 1973 ended the experiment. [4]',
        ],
      },
      {
        heading: 'The strongest case for cybernetic planning',
        paragraphs: [
          'A planner can leave decisions near the people who understand them. A plant can handle routine fluctuations locally and refer persistent disruptions to a coordinator with access to resources across plants. A sudden fall in output may warrant a phone call. The same change in an ordinary monthly report might arrive too late to matter.',
          'This design takes Hayek’s concern about local knowledge seriously. If a truck is stranded behind a damaged bridge, a dispatcher who knows the road may have more useful information than a buyer observing a higher freight rate. A network can also convey an urgent medical need from a community with little purchasing power. A public authority may reasonably give that need priority.',
          'The case grows stronger if a planning procedure can turn information into explicit comparisons. Cottrell and Cockshott propose calculating direct and indirect labor requirements with efficient algorithms and adjusting production in response to consumer choices. Their later proposal supplies a candidate rule for valuation. It should be evaluated on its own merits, separately from the Chilean project. [5]',
        ],
      },
      {
        heading: 'What a complete inventory leaves undecided',
        paragraphs: [
          'Consider a deliberately small planning problem. One available truck can deliver either ten food packages or six medical kits today. Each trip takes the same labor and fuel. Let f and m represent the social weights on a delivered package and kit. If the aim is to maximize weighted deliveries, food wins when 10f exceeds 6m. The kits win when the inequality reverses.',
          'With both weights equal to one, food wins. If a clinic reports that the kits will prevent an outbreak and the weight on each kit rises to two, the kits win. Every physical quantity in the dispatch office can stay the same. A rule for updating priorities has changed the allocation.',
          'A planning authority can publicly choose weights, guarantee minimum deliveries or let local representatives negotiate. Once the objective and feasible options are specified, optimization can reveal the value of relaxing a constraint within that model. Economists call this a shadow price. Its usefulness depends on the objective, the constraints and which alternatives enter the model. Market bids likewise reflect an allocation of purchasing power and can omit harms to third parties.',
          'The more demanding Austrian objection concerns the options that never enter the comparison. Who can propose a new cold chain, obtain resources to try it, challenge the reported benefits and redirect investment after a failure? Answering those questions requires an account of authority, experiments and correction over time. [1] [2]',
        ],
      },
      {
        heading: 'A fair test of the historical claim',
        paragraphs: [
          'For emergency distribution, compare delivery times, spoilage and unmet essential orders across similarly affected districts with different network access. Account for the possibility that the worst affected districts received better connections first. For investment, follow rival project proposals, forecasts, resources committed and subsequent revisions over several years.',
          'The strike supplies evidence for the first inquiry. The short life and limited scope of Cybersyn leave the second unresolved. Its violent termination also makes its disappearance poor evidence of economic failure. The defensible conclusion is that a public communication network helped coordinate a crisis response. The broader question of economic calculation remains open to competing institutional proposals.',
        ],
      },
    ],
    sources: [
      {
        author: 'Ludwig von Mises',
        title: 'Economic Calculation in the Socialist Commonwealth',
        year: '1920',
        url: 'https://mises.org/online-book/economic-calculation-socialist-commonwealth/3-economic-calculation-socialist-commonwealth',
        note: 'Section 3 gives the ownership and exchange argument.',
      },
      {
        author: 'F. A. Hayek',
        title: 'The Use of Knowledge in Society',
        year: '1945',
        url: 'https://www.econlib.org/library/Essays/hykKnw.html',
        note: 'Sections III–VI discuss local knowledge and adjustment to change.',
      },
      {
        author: 'Eden Medina',
        title: 'Designing Freedom, Regulating a Nation: Socialist Cybernetics in Allende’s Chile',
        year: '2006',
        url: 'https://doi.org/10.1017/S0022216X06001179',
        note: 'Journal of Latin American Studies 38(3), pp. 571–606. Historical analysis of the design and political context.',
      },
      {
        author: 'Eden Medina',
        title: 'Project Cybersyn: Chile’s Radical Experiment in Cybernetic Socialism',
        year: '2023',
        url: 'https://thereader.mitpress.mit.edu/project-cybersyn-chiles-radical-experiment-in-cybernetic-socialism/',
        note: 'Open book excerpt. The section “Allende’s Last Year” documents the strike and Beer’s traffic estimate.',
      },
      {
        author: 'Allin Cottrell and W. Paul Cockshott',
        title: 'Calculation, Complexity and Planning: The Socialist Calculation Debate Once Again',
        year: '1993',
        url: 'https://users.wfu.edu/cottrell/socialism_book/calculation_debate.pdf',
        note: 'Sections 4.2.1–4.2.2 develop a computational alternative using labor time and consumer feedback. PDF.',
      },
    ],
    related: ['ecp', 'calculation-debate', 'calculation', 'walmart'],
  },
  {
    id: 'walmart',
    title: 'Could an economy plan like Walmart?',
    summary:
      'Walmart coordinates vast supply chains. Its choice of which trucks to own helps explain the limits.',
    topic: 'Economics',
    level: 'Advanced',
    kind: 'Critique',
    tags: [
      'Walmart',
      'Economic calculation',
      'ECP',
      'Planning',
      'Coase',
      'Firms',
      'Transaction costs',
      'Socialism',
      'Mises',
    ],
    answer:
      'Walmart demonstrates that large organizations can coordinate many activities internally. Its use of suppliers, outside carriers and consumer sales leaves open how well the same methods would work if one organization controlled all production.',
    sections: [
      {
        heading: 'Start with the trucks',
        paragraphs: [
          'In its fiscal 2025 annual filing, Walmart reported 164 distribution facilities in its U.S. segment. Most purchases of store merchandise passed through them. Its own trucks carried most general merchandise and dry groceries. For most perishable groceries, Walmart contracted with outside carriers. The same retailer used two different ways to organize freight. [1]',
          'Why should a company able to coordinate so many deliveries buy transport services from anyone else? That question cuts both ways. If markets are so good at coordination, why own trucks at all?',
        ],
      },
      {
        heading: 'Take the planning argument seriously',
        paragraphs: [
          'Leigh Phillips and Michal Rozworski argue that the scale of planning inside modern corporations gives democratic socialists a working example of coordination beyond spot markets. Their proposal is to put such capacities to social purposes under democratic control. They take issue with the claim that large, complex supply chains are intrinsically beyond the reach of deliberate organization. [2]',
          'Consider a shipment of bottled water. A warehouse and the stores it serves could bargain over each pallet. Alternatively, a dispatcher could see deliveries in transit, store inventories and empty space on scheduled trucks. A single decision to redirect a load could avert a stockout at one store while costing another store very little. Requiring a fresh negotiation among departments for each change might make service worse.',
          'A public network could use similar methods to keep rural clinics supplied. Elected authorities might require delivery to every clinic within 24 hours, including routes that lose money. The existence of such a goal is a reason to examine what collective planning could accomplish. It also gives us a standard against which to judge it.',
        ],
      },
      {
        heading: 'Coase asks where the firm should end',
        paragraphs: [
          'Ronald Coase explained why a firm might replace a series of market contracts with instructions. Finding prices, negotiating terms, writing contracts and resolving disputes all use resources. Managers can sometimes coordinate the same activity more cheaply. Internal organization carries costs of its own, including supervision and mistakes. An organization deciding whether to expand should compare the extra costs of handling the next activity internally with the available alternatives. [3]',
          'Suppose an outside carrier quotes $420 for a route. Arranging and checking the contract costs another $30. Using an available company truck would cost $320 in labor, fuel and wear. At first glance the private fleet saves $130. Now suppose taking the truck off another job forces the company to spend $180 covering that delivery. The full incremental cost of sending its own truck is $500. The carrier saves $50.',
          'These figures are illustrative. Walmart’s filing documents its mix of carriers without establishing what caused the difference between dry and perishable freight. A useful investigation would measure route density, refrigeration requirements, seasonal peaks and the cost of keeping spare capacity ready. Each could affect which arrangement is cheaper.',
        ],
      },
      {
        heading: 'Where the calculation objection bites',
        paragraphs: [
          'A dispatcher can act without asking stores to bid for every delivery. Meanwhile the company receives quotes from carriers, pays for fuel and observes which goods sell at the prices it sets. Those outside transactions supply some of the numbers used in internal comparisons.',
          'Mises argued that a manager running an existing operation performs only part of the work involved in allocating capital. Someone must also decide whether to build another distribution center, expand an independent refrigerated fleet or release the land and equipment for a different use. Rival investors make conflicting forecasts, commit resources and can lose control of those resources after persistent mistakes. [4]',
          'If a single owner absorbed the carriers, the fuel producers and every competing user of the land, the outside quote in our example might disappear. It could assign an internal charge to truck time. The question is how that charge would respond to a new use for vehicles that the transport department has never considered.',
        ],
      },
      {
        heading: 'Can an internal price do the job?',
        paragraphs: [
          'A serious reply is that the opportunity cost of using a truck can sometimes be observed directly. If the vehicle is scarce, solve the dispatch problem with and without one extra truck. The difference in the best attainable outcome tells the planner what that truck is worth for the specified objective. Repeated trials can reveal better routes. Independent teams could propose new services and compete for experimental budgets.',
          'That reply weakens any claim that a missing market quote makes every comparison impossible. It still requires a process for identifying new options, setting priorities and stopping unsuccessful experiments. A private firm faces related hazards. Managers may hide mistakes, and profit can reward ignoring costs imposed on neighbors. An honest comparison has to count failures on both sides.',
          'A useful test would compare delivery reliability, total resources used, working conditions and adaptation to disruptions across public, private and mixed systems with similar obligations. Walmart gives powerful evidence that coordinated distribution can work at scale. Its own mixture of ownership and contracts gives little reason to assume that the most effective boundary of a firm must encompass the entire economy.',
        ],
      },
    ],
    sources: [
      {
        author: 'Walmart Inc.',
        title: 'Form 10-K for the fiscal year ended January 31, 2025',
        year: '2025',
        url: 'https://www.sec.gov/Archives/edgar/data/104169/000010416925000021/wmt-20250131.htm',
        note: 'Item 1, Walmart U.S. Segment, Distribution. Describes facilities and the split between private and common carriers.',
      },
      {
        author: 'Leigh Phillips and Michal Rozworski',
        title: 'The People’s Republic of Walmart',
        year: '2019',
        url: 'https://www.versobooks.com/products/636-the-people-s-republic-of-walmart',
        note: 'The authors’ case for applying the planning capabilities of large corporations to democratic ends.',
      },
      {
        author: 'Ronald H. Coase',
        title: 'The Institutional Structure of Production',
        year: '1991',
        url: 'https://www.nobelprize.org/prizes/economic-sciences/1991/coase/lecture/',
        note: 'Coase revisits his 1937 paper The Nature of the Firm and explains why markets and internal direction coexist.',
      },
      {
        author: 'Ludwig von Mises',
        title: 'Human Action, Chapter XXVI, §5, Quasi-market',
        year: '1949',
        url: 'https://mises.org/online-book/human-action/chapter-xxvi-impossibility-economic-calculation-under-socialism/5-quasi-market',
        note: 'Pages 707–709 discuss corporate managers and decisions about the allocation of capital.',
      },
    ],
    related: ['ecp', 'calculation-debate', 'calculation', 'cybersyn'],
  },
]
