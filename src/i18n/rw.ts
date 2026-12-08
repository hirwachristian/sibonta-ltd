/**
 * Kinyarwanda translations. Left: the exact English text used on the website. Right: Kinyarwanda.
 *
 * DRAFT: to be checked by a native Kinyarwanda speaker at SIBONTA before going live.
 * Keep key financial words consistent with the word list (glossary) below.
 *
 * Glossary (use these words everywhere):
 *   Loan = Inguzanyo · Interest = Inyungu · Repayment = Kwishyura · Guarantor = Umwishingizi
 *   Collateral = Ingwate · Applicant = Usaba · Salary advance = Avansi ku mushahara
 *   Debt counselling = Ubujyanama ku myenda · Financial advisory = Ubujyanama mu by'imari
 *   Accounting = Ibaruramari · Audit = Igenzura ry'imari · Payroll = Imicungire y'imishahara
 *   Financial statements = Raporo z'imari · SMEs = Ibigo bito n'ibiciriritse
 *   Entrepreneur = Rwiyemezamirimo · Young people = Urubyiruko · Women = Abagore
 *   Affordability = Ubushobozi bwo kwishyura · Cash flow = Amafaranga yinjira n'asohoka
 */
import { RW_LOAN } from './rw-loan';
import { RW_IT } from './rw-it';

export const RW: Record<string, string> = {
  /* ---------------------------------------------------------------- Menu & common */
  'Home': 'Ahabanza',
  'Products & Services': 'Ibicuruzwa na Serivisi',
  'Loan Planner': 'Igenamigambi ry’inguzanyo',
  'About Us': 'Abo Turi Bo',
  'Who We Serve': 'Abo Dukorera',
  'Contact Us': 'Twandikire',
  'FAQs': 'Ibibazo Bikunze Kubazwa',
  'Apply for a Loan': 'Saba Inguzanyo',
  'Open navigation menu': 'Fungura urutonde rw’ibice',
  'Close navigation menu': 'Funga urutonde rw’ibice',
  'Primary Navigation': 'Urutonde rw’ibice by’ingenzi',
  'Mobile Navigation': 'Urutonde rw’ibice kuri telefone',
  'Language': 'Ururimi',
  'Choose language': 'Hitamo ururimi',
  'Finance Today • Better Tomorrow': 'Imari Uyu Munsi • Ejo Heza',

  /* ---------------------------------------------------------------- Home (welcome) */
  'Your Partner for a Brighter Financial Future': 'Umufatanyabikorwa Wawe ku Hazaza Heza h’Imari',
  'Responsible loans, debt counselling, financial advisory, and accounting for SMEs, entrepreneurs, women, and young people in Rwanda.':
    'Inguzanyo zitangwa mu buryo bunoze, ubujyanama ku myenda, ubujyanama mu by’imari n’ibaruramari ku bigo bito n’ibiciriritse, ba rwiyemezamirimo, abagore n’urubyiruko mu Rwanda.',
  'Explore Products & Services': 'Reba Ibicuruzwa na Serivisi',
  'Estimate Loan Repayment': 'Bara Uko Wazishyura Inguzanyo',
  'Small business owner and financial advisor reviewing business performance charts together at a sunlit oak table':
    'Nyiri ubucuruzi buto n’umujyanama mu by’imari basuzumira hamwe imbonerahamwe z’imikorere y’ubucuruzi',
  'Young plant growing from a glass full of coins, a symbol of savings and financial growth':
    'Igiti gito kimera mu kirahure cyuzuye ibiceri, ikimenyetso cyo kuzigama no gutera imbere mu by’imari',
  'Calculator, banknotes and financial charts on a desk during budget planning':
    'Imashini ibara, inoti n’imbonerahamwe z’imari ku meza mu gihe cyo gutegura ingengo y’imari',

  /* ---------------------------------------------------------------- Products & Services */
  'Practical credit, financial advisory, and accounting under one roof':
    'Inguzanyo, ubujyanama mu by’imari n’ibaruramari ahantu hamwe',
  'Every solution is built to strengthen cash flow, promote responsible borrowing, and give individuals and growing enterprises reliable financial clarity.':
    'Buri serivisi igamije gukomeza amafaranga yinjira n’asohoka, guteza imbere imyitwarire myiza mu kuguza, no guha abantu ku giti cyabo n’ibigo biri gutera imbere amakuru y’imari asobanutse kandi yizewe.',
  'Credit & Loan Products': 'Inguzanyo n’Ibicuruzwa by’Inguzanyo',
  'Responsible financing for working capital, recovery, new ventures, and salary advances, always assessed against what you can comfortably repay.':
    'Inguzanyo zitangwa mu buryo bunoze ku gishoro gikoreshwa, kuzahura ubucuruzi, imishinga mishya n’avansi ku mushahara, buri gihe hagendewe ku bushobozi bwawe bwo kwishyura nta mananiza.',
  'Advisory & Business Support': 'Ubujyanama no Gufasha Ubucuruzi',
  'Practical guidance, accounting, payroll, and debt counselling that keep your finances organised and your business ready to grow.':
    'Inama zifatika, ibaruramari, imicungire y’imishahara n’ubujyanama ku myenda bituma imari yawe ihora iri ku murongo kandi ubucuruzi bwawe bwiteguye gutera imbere.',
  'Estimate a repayment': 'Bara uko wakwishyura',
  'Estimate repayment →': 'Bara uko wakwishyura →',
  'Ideal for: ': 'Bigenewe: ',

  // Service titles
  'SME Working Capital Loans': 'Inguzanyo y’Igishoro ku Bigo Bito n’Ibiciriritse',
  'Emergency Business Recovery Loans': 'Inguzanyo yo Kuzahura Ubucuruzi mu Bihe Bidasanzwe',
  'Individual Entrepreneur Loans': 'Inguzanyo ya Rwiyemezamirimo ku Giti Cye',
  'Individual Salary Advance': 'Avansi ku Mushahara',
  'Business Advisory Services': 'Serivisi z’Ubujyanama mu Bucuruzi',
  'Debt Counselling Services': 'Serivisi z’Ubujyanama ku Myenda',
  'Accounting and Bookkeeping': 'Ibaruramari no Kubika Inyandiko z’Imari',
  'Financial Statements Preparation': 'Gutegura Raporo z’Imari',
  'Payroll Management': 'Imicungire y’Imishahara',
  'Accounting and Auditing Services': 'Serivisi z’Ibaruramari n’Igenzura ry’Imari',

  // Service summaries
  'Financial support for small and medium-sized enterprises to purchase stock, pay suppliers, manage operating expenses, and maintain business growth.':
    'Inkunga y’imari ku bigo bito n’ibiciriritse yo kugura ibicuruzwa, kwishyura ababigemura, gucunga amafaranga y’imikorere ya buri munsi no gukomeza iterambere ry’ubucuruzi.',
  'Short-term financing to help businesses overcome unexpected financial challenges, restore operations, and recover from temporary cash-flow difficulties.':
    'Inguzanyo y’igihe gito ifasha ubucuruzi guhangana n’ibibazo by’imari bitunguranye, gusubukura imirimo no kuva mu bibazo by’igihe gito by’amafaranga yinjira n’asohoka.',
  'Financing for individuals operating small businesses to invest in equipment, increase stock, expand activities, and improve their income.':
    'Inguzanyo ku bantu bafite ubucuruzi buto yo gushora mu bikoresho, kongera ibicuruzwa, kwagura ibikorwa no kongera amafaranga binjiza.',
  'Short-term financing for eligible salaried employees, with repayment through salary deductions, subject to affordability and applicable lending requirements.':
    'Inguzanyo y’igihe gito ku bakozi bahembwa umushahara bujuje ibisabwa, yishyurwa hakatwa ku mushahara, hashingiwe ku bushobozi bwo kwishyura n’ibisabwa mu gutanga inguzanyo.',
  'Practical advice on business planning, financial management, business growth, and improving profitability.':
    'Inama zifatika ku igenamigambi ry’ubucuruzi, imicungire y’imari, iterambere ry’ubucuruzi no kongera inyungu.',
  'Support to individuals and businesses experiencing financial difficulties through debt assessment, budgeting, repayment planning, and responsible debt management.':
    'Gufasha abantu n’ubucuruzi bafite ibibazo by’imari binyuze mu isesengura ry’imyenda, gutegura ingengo y’imari, gutegura uko bazishyura no gucunga imyenda neza.',
  'Assistance with recording financial transactions, maintaining accounting records, and preparing reliable financial information.':
    'Gufasha kwandika ibikorwa by’imari, kubika inyandiko z’ibaruramari no gutegura amakuru y’imari yizewe.',
  'Preparation of financial statements and reports to help businesses understand their financial performance and position.':
    'Gutegura raporo z’imari zifasha ubucuruzi kumenya uko bwitwaye mu by’imari n’aho buhagaze.',
  'Support with payroll calculations, salary schedules, statutory deductions, and payroll reporting.':
    'Gufasha mu kubara imishahara, gutegura urutonde rw’imishahara, imisanzu iteganywa n’amategeko na raporo z’imishahara.',
  'Accounting support and, where appropriately authorized, independent audit services in accordance with applicable professional and regulatory requirements.':
    'Ubufasha mu ibaruramari kandi, aho twabiherewe uburenganzira, serivisi z’igenzura ry’imari ryigenga hakurikijwe amabwiriza y’umwuga n’ay’inzego zibishinzwe.',

  // Service key uses
  'Stock and inventory replenishment': 'Kongera ibicuruzwa mu bubiko',
  'Timely supplier settlements': 'Kwishyura ababigemura ku gihe',
  'Day-to-day operating expenses': 'Amafaranga y’imikorere ya buri munsi',
  'Sustained working capital cycles': 'Igishoro gihoraho cyo gukora',
  'Bridging temporary cash-flow gaps': 'Kuziba icyuho cy’igihe gito mu mafaranga',
  'Restoring interrupted business operations': 'Gusubukura ibikorwa by’ubucuruzi byahagaze',
  'Covering urgent operational disruptions': 'Guhangana n’ibibazo byihutirwa mu mikorere',
  'Structured short-term recovery repayment': 'Kwishyura mu gihe gito ku buryo buteguwe neza',
  'Purchasing tools and business equipment': 'Kugura ibikoresho by’ubucuruzi',
  'Expanding daily trading stock': 'Kongera ibicuruzwa bya buri munsi',
  'Scaling service or retail activities': 'Kwagura ibikorwa bya serivisi cyangwa iby’ubucuruzi',
  'Strengthening household and enterprise income': 'Kongera amafaranga yinjira mu rugo no mu bucuruzi',
  'Structured short-term personal liquidity': 'Amafaranga y’igihe gito ku giti cyawe ateguwe neza',
  'Convenient repayment via salary deductions': 'Kwishyura byoroshye hakatwa ku mushahara',
  'Transparent affordability assessment upfront': 'Isuzuma risobanutse ry’ubushobozi bwo kwishyura mbere',
  'Predictable deduction schedules': 'Gahunda yo gukata izwi mbere',
  'Actionable business and expansion planning': 'Igenamigambi rifatika ry’ubucuruzi no kwaguka',
  'Cash-flow and financial management discipline': 'Imicungire inoze y’amafaranga n’imari',
  'Margin and profitability optimization': 'Kongera inyungu',
  'Investment readiness guidance': 'Inama zo kwitegura ishoramari',
  'Comprehensive personal or business debt assessment': 'Isesengura ryuzuye ry’imyenda y’umuntu cyangwa y’ubucuruzi',
  'Realistic household and enterprise budgeting': 'Ingengo y’imari ishoboka y’urugo n’ubucuruzi',
  'Structured, sustainable repayment planning': 'Gahunda yo kwishyura iteguwe neza kandi ishoboka',
  'Long-term responsible debt management habits': 'Imyitwarire myiza irambye mu gucunga imyenda',
  'Accurate daily transaction recording': 'Kwandika neza ibikorwa by’imari bya buri munsi',
  'Organized ledgers and accounting records': 'Ibitabo n’inyandiko z’ibaruramari biri ku murongo',
  'Monthly bank and account reconciliations': 'Guhuza buri kwezi konti za banki n’izindi konti',
  'Reliable financial data for decision-making': 'Amakuru y’imari yizewe yo gufata ibyemezo',
  'Income statements and balance sheets': 'Raporo z’inyungu n’igihombo n’imbonerahamwe y’umutungo',
  'Cash-flow position reporting': 'Raporo z’amafaranga yinjira n’asohoka',
  'Clear visibility into enterprise performance': 'Kumenya neza uko ubucuruzi bwitwara',
  'Documentation ready for lenders and stakeholders': 'Inyandiko ziteguye ku batanga inguzanyo n’abafatanyabikorwa',
  'Accurate periodic payroll calculations': 'Kubara neza imishahara buri gihe',
  'Organized employee salary schedules': 'Urutonde rw’imishahara y’abakozi ruri ku murongo',
  'Statutory deduction tracking and compliance': 'Gukurikirana imisanzu iteganywa n’amategeko no kuyubahiriza',
  'Clear payroll summaries and reporting': 'Incamake na raporo by’imishahara bisobanutse',
  'Structured internal accounting reviews': 'Isuzuma ry’imbere ry’ibaruramari riteguwe neza',
  'Independent audit engagements where authorized': 'Igenzura ry’imari ryigenga aho byemewe',
  'Adherence to professional and regulatory standards': 'Kubahiriza amahame y’umwuga n’amabwiriza',
  'Governance and stakeholder confidence': 'Imiyoborere myiza no kwizerwa n’abafatanyabikorwa',

  // Regulatory notes
  'Subject to affordability verification and applicable lending requirements.':
    'Hashingiwe ku isuzuma ry’ubushobozi bwo kwishyura n’ibisabwa mu gutanga inguzanyo.',
  'Independent audit services provided where appropriately authorized in accordance with applicable professional and regulatory requirements.':
    'Serivisi z’igenzura ry’imari ryigenga zitangwa aho twabiherewe uburenganzira, hakurikijwe amabwiriza y’umwuga n’ay’inzego zibishinzwe.',

  // "Ideal for" groups
  'SMEs': 'Ibigo bito n’ibiciriritse',
  'Established traders & service firms': 'Abacuruzi n’ibigo bitanga serivisi bimaze igihe',
  'Resilient enterprises facing short-term shocks': 'Ibigo bihanganye bihuye n’ibibazo by’igihe gito',
  'Individual Entrepreneurs': 'Ba rwiyemezamirimo ku giti cyabo',
  'Women': 'Abagore',
  'Young People': 'Urubyiruko',
  'Eligible salaried employees': 'Abakozi bahembwa bujuje ibisabwa',
  'Individuals': 'Abantu ku giti cyabo',
  'Salaried borrowers': 'Abaguzi bahembwa umushahara',
  'Growing enterprises': 'Ibigo biri gutera imbere',
  'Employers': 'Abakoresha',
  'Institutions & regulated businesses': 'Ibigo n’ubucuruzi bugenzurwa',

  /* ---------------------------------------------------------------- About Us */
  'Empowering people and businesses to build a brighter financial future':
    'Guha ubushobozi abantu n’ubucuruzi kugira ngo bubake ahazaza heza h’imari',
  'At SIBONTA Finance Ltd, we believe that access to the right financial solutions can transform lives, strengthen businesses, and create lasting opportunities.':
    'Muri SIBONTA Finance Ltd, twemera ko kubona serivisi z’imari zikwiye bishobora guhindura ubuzima, gukomeza ubucuruzi no gutanga amahirwe arambye.',
  'We are committed to empowering small and medium-sized enterprises (SMEs), individual entrepreneurs, women, and young people through accessible financial services, responsible lending, professional financial advisory, and debt counselling.':
    'Twiyemeje guha ubushobozi ibigo bito n’ibiciriritse, ba rwiyemezamirimo ku giti cyabo, abagore n’urubyiruko binyuze muri serivisi z’imari zigerwaho na bose, inguzanyo zitangwa mu buryo bunoze, ubujyanama bw’umwuga mu by’imari n’ubujyanama ku myenda.',
  'Whether you are starting a business, expanding your enterprise, overcoming financial challenges, or working towards greater financial independence, we are here to help you unlock your potential and achieve your goals.':
    'Waba utangiye ubucuruzi, waguka, uhanganye n’ibibazo by’imari, cyangwa ushaka kwigenga mu by’imari, turi hano ngo tugufashe kugaragaza ubushobozi bwawe no kugera ku ntego zawe.',
  'Our Commitment': 'Icyo Twiyemeje',
  '“Your ambitions matter, your growth is our priority, and your brighter financial future is our commitment.”':
    '“Inzozi zawe zifite agaciro, iterambere ryawe ni wo mwanya wa mbere kuri twe, kandi ahazaza heza h’imari yawe ni cyo twiyemeje.”',
  'Kicukiro, Kigali · Rwanda': 'Kicukiro, Kigali · Rwanda',
  'Clients served': 'Abakiriya twakoreye',
  'Support': 'Ubufasha',
  'Years of experience': 'Imyaka y’uburambe',
  'Our Mission': 'Intego Yacu',
  'To promote financial inclusion, foster entrepreneurship, and support sustainable economic growth by providing practical, customer-focused financial solutions that help individuals and businesses thrive.':
    'Guteza imbere uburyo bwo kugeza serivisi z’imari kuri bose, gushyigikira ubwiyemezamirimo no gushyigikira iterambere ry’ubukungu rirambye, dutanga serivisi z’imari zifatika zita ku mukiriya zifasha abantu n’ubucuruzi gutera imbere.',
  'Our Vision': 'Icyerekezo Cyacu',
  'A future where every entrepreneur, business, and household has the financial access, knowledge, and support they need to grow with confidence and build lasting prosperity.':
    'Ahazaza aho buri rwiyemezamirimo, buri bucuruzi na buri rugo bafite uburyo bwo kubona serivisi z’imari, ubumenyi n’ubufasha bakeneye kugira ngo batere imbere bafite icyizere kandi bubake iterambere rirambye.',
  'What we stand for': 'Indangagaciro Zacu',
  'Responsible Lending': 'Gutanga Inguzanyo mu Buryo Bunoze',
  'We lend around real cash flow, so every repayment plan is one you can comfortably keep.':
    'Dutanga inguzanyo hashingiwe ku mafaranga winjiza koko, kugira ngo buri gahunda yo kwishyura ibe iyo ushobora kubahiriza nta mananiza.',
  'Financial Inclusion': 'Serivisi z’Imari kuri Bose',
  'We open doors for those often underserved, including SMEs, entrepreneurs, women, and young people.':
    'Dufungurira amarembo abakunze kutagerwaho na serivisi z’imari, barimo ibigo bito n’ibiciriritse, ba rwiyemezamirimo, abagore n’urubyiruko.',
  'Integrity & Transparency': 'Ubunyangamugayo no Gukorera mu Mucyo',
  'Clear terms, honest advice, and no surprises, from your first conversation to your final repayment.':
    'Amasezerano asobanutse, inama z’ukuri kandi nta bitunguranye, kuva ku kiganiro cya mbere kugeza wishyuye bwa nyuma.',
  'Partnership for Growth': 'Ubufatanye mu Iterambere',
  'Your ambitions matter. We stay beside you with guidance as your business and goals grow.':
    'Inzozi zawe zifite agaciro. Tuguma iruhande rwawe tukugira inama uko ubucuruzi bwawe n’intego zawe bikura.',

  /* ---------------------------------------------------------------- Who We Serve */
  'Our Target Customers': 'Abakiriya Bacu',
  'Financial inclusion designed for real enterprises and everyday ambition':
    'Serivisi z’imari zigenewe ubucuruzi nyabwo n’inzozi za buri munsi',
  'Whether you are starting a business, expanding an established enterprise, overcoming financial challenges, or building greater financial independence, our support adapts to your stage.':
    'Waba utangiye ubucuruzi, waguka ubucuruzi bumaze igihe, uhanganye n’ibibazo by’imari, cyangwa wubaka ubwigenge mu by’imari, ubufasha bwacu bujyana n’aho ugeze.',
  'Customer segments served by SIBONTA Finance Ltd': 'Ibyiciro by’abakiriya SIBONTA Finance Ltd ikorera',
  'Tailored SIBONTA Solutions': 'Serivisi za SIBONTA Zikugenewe',
  'Start {segment} Inquiry': 'Tangira Ubusabe: {segment}',

  // Segment headlines and summaries
  'Working capital, business recovery, and disciplined financial management.':
    'Igishoro cyo gukora, kuzahura ubucuruzi n’imicungire inoze y’imari.',
  'Working capital · Business recovery · Financial management': 'Igishoro · Kuzahura ubucuruzi · Imicungire y’imari',
  'Small and medium-sized enterprises drive local employment and supply chains. We combine working capital and recovery credit with reliable bookkeeping, payroll management, financial statements, and audit support so owners can scale on solid numbers.':
    'Ibigo bito n’ibiciriritse bitanga akazi kandi bigateza imbere ubucuruzi mu gace bikoreramo. Duhuza inguzanyo y’igishoro n’iyo kuzahura ubucuruzi n’ibaruramari ryizewe, imicungire y’imishahara, raporo z’imari n’igenzura, kugira ngo ba nyir’ibigo bagure ibikorwa bashingiye ku mibare ifatika.',
  'SME business owner reviewing stock inventory on a tablet in a well-organized workshop and retail store':
    'Nyiri ubucuruzi buto asuzuma ibicuruzwa biri mu bubiko akoresheje tabuleti mu iduka riri ku murongo',
  'Payroll Management & Auditing': 'Imicungire y’Imishahara n’Igenzura ry’Imari',
  'Business loans, accurate bookkeeping, and practical advisory for sole operators.':
    'Inguzanyo z’ubucuruzi, kubika neza inyandiko z’imari n’inama zifatika ku bakora ku giti cyabo.',
  'Business loans · Bookkeeping · Business advisory': 'Inguzanyo z’ubucuruzi · Inyandiko z’imari · Ubujyanama mu bucuruzi',
  'Independent traders, artisans, and service founders need capital that fits real cash cycles alongside clear financial records. We help individual entrepreneurs acquire equipment, grow stock, and build profitable operations.':
    'Abacuruzi bigenga, abanyabukorikori n’abatangije serivisi bakeneye igishoro gihuye n’uko amafaranga yabo yinjira koko, hamwe n’inyandiko z’imari zisobanutse. Dufasha ba rwiyemezamirimo kubona ibikoresho, kongera ibicuruzwa no kubaka ibikorwa byunguka.',
  'Individual business owner consulting with a financial advisor over growth projections at an oak table':
    'Nyiri ubucuruzi aganira n’umujyanama mu by’imari ku iteganyamigambi ry’iterambere',
  'Financial access, enterprise development, and lasting economic empowerment.':
    'Kubona serivisi z’imari, guteza imbere ubucuruzi no kongererwa ubushobozi mu bukungu mu buryo burambye.',
  'Financial access · Enterprise development · Economic empowerment':
    'Kubona serivisi z’imari · Guteza imbere ubucuruzi · Kongererwa ubushobozi mu bukungu',
  'Closing the financial access gap unlocks resilient enterprises and stronger communities. SIBONTA Finance Ltd provides accessible credit, tailored business planning, and supportive advisory to help women founders establish and expand sustainable businesses.':
    'Kuziba icyuho mu kubona serivisi z’imari bituma havuka ubucuruzi buhamye n’imiryango ikomeye. SIBONTA Finance Ltd itanga inguzanyo zigerwaho, igenamigambi ry’ubucuruzi rikugenewe n’inama zifasha abagore ba rwiyemezamirimo gutangiza no kwagura ubucuruzi burambye.',
  'Woman entrepreneur managing financial reports and enterprise operations from a sunlit studio desk':
    'Umugore rwiyemezamirimo acunga raporo z’imari n’ibikorwa by’ubucuruzi bwe ari ku meza y’akazi',
  'Entrepreneurship financing, business development, and practical financial literacy.':
    'Inguzanyo z’ubwiyemezamirimo, guteza imbere ubucuruzi n’ubumenyi bufatika mu by’imari.',
  'Entrepreneurship financing · Business development · Financial literacy':
    'Inguzanyo z’ubwiyemezamirimo · Guteza imbere ubucuruzi · Ubumenyi mu by’imari',
  'Young founders and emerging professionals deserve structured guidance from day one. We pair accessible startup and growth financing with financial literacy, budgeting, and responsible debt management so young people build durable ventures.':
    'Urubyiruko rutangiza imishinga n’abatangiye umwuga bakwiye ubuyobozi buteguwe neza kuva ku munsi wa mbere. Duhuza inguzanyo zigerwaho zo gutangiza no kwagura imishinga n’ubumenyi mu by’imari, gutegura ingengo y’imari no gucunga imyenda neza, kugira ngo urubyiruko rwubake imishinga irambye.',
  'Young entrepreneurs collaborating over business budgets and product prototypes in a modern studio':
    'Urubyiruko rwiyemezamirimo rufatanya gutegura ingengo y’imari y’ubucuruzi n’ingero z’ibicuruzwa',

  /* ---------------------------------------------------------------- Contact Us */
  'Request a Consultation': 'Saba Inama',
  'Talk to an advisor before you decide': 'Vugana n’umujyanama mbere yo gufata icyemezo',
  'Not sure which product fits, or want to talk through your numbers first? Send us a few details and an advisor will get back to you.':
    'Ntuzi neza serivisi ikubereye, cyangwa ushaka kubanza kuganira ku mibare yawe? Twoherereze amakuru make, umujyanama azakugarukira.',
  'Prefer to reach us directly?': 'Ukunda kutwegera mu buryo butaziguye?',
  'Visit our office': 'Sura ibiro byacu',
  'Diamond House, 2nd Floor, KK 15 Road, Kicukiro, Kigali': 'Diamond House, Etaje ya 2, KK 15 Road, Kicukiro, Kigali',
  'Diamond House, 2nd Floor, KK 15 Road': 'Diamond House, Etaje ya 2, KK 15 Road',
  'Kicukiro, Kigali, Rwanda': 'Kicukiro, Kigali, Rwanda',
  'Call us': 'Duhamagare',
  'Email us': 'Twandikire kuri imeri',
  'Chat on WhatsApp': 'Tuvugishe kuri WhatsApp',
  'What Happens Next': 'Ibikurikiraho',
  'We review your inquiry alongside your customer profile and requested solution.':
    'Dusuzuma ubusabe bwawe hamwe n’icyiciro cy’umukiriya urimo na serivisi wasabye.',
  'An advisor schedules a tailored discussion covering documentation, affordability, or advisory scope.':
    'Umujyanama ateganya ikiganiro kikugenewe ku byangombwa, ubushobozi bwo kwishyura cyangwa inama ukeneye.',
  'You receive a clear, practical roadmap built for sustainable financial growth.':
    'Uhabwa gahunda isobanutse kandi ifatika igamije iterambere rirambye mu by’imari.',
  'Consultation request recorded': 'Ubusabe bw’inama bwakiriwe',
  'Thank you, {name}. Your inquiry regarding {service} has been prepared with reference {ref}.':
    'Murakoze, {name}. Ubusabe bwanyu bujyanye na {service} bwanditswe ku nimero {ref}.',
  'Customer Profile': 'Icyiciro cy’Umukiriya',
  'Service Requested': 'Serivisi Yasabwe',
  'Contact Details': 'Uko Twakubona',
  'All credit products remain subject to affordability assessment and applicable lending requirements. Independent audit services are offered where appropriately authorized.':
    'Inguzanyo zose zitangwa hashingiwe ku isuzuma ry’ubushobozi bwo kwishyura n’ibisabwa mu gutanga inguzanyo. Serivisi z’igenzura ry’imari ryigenga zitangwa aho twabiherewe uburenganzira.',
  'Submit Another Inquiry': 'Ohereza Ubundi Busabe',
  'Request a Financial Consultation': 'Saba Inama mu by’Imari',
  'Share your details and preferred product or advisory service below.':
    'Andika amakuru yawe n’igicuruzwa cyangwa serivisi y’ubujyanama wifuza hepfo.',
  'Full Name / Business Name': 'Amazina Yombi / Izina ry’Ubucuruzi',
  'e.g. Grace N. / Horizon Craft Ltd': 'urugero: Grace N. / Horizon Craft Ltd',
  'Salaried Employee': 'Umukozi Uhembwa',
  'Email Address': 'Imeri',
  'Phone Number': 'Nimero ya Telefone',
  'Product or Service of Interest': 'Igicuruzwa cyangwa Serivisi Wifuza',
  'Credit and Loan Products': 'Inguzanyo',
  'Financial Advisory and Business Support Services': 'Ubujyanama mu by’Imari no Gufasha Ubucuruzi',
  'Goals or Financing Summary (Optional)': 'Intego cyangwa Incamake y’Ibyo Ukeneye (Si ngombwa)',
  'Briefly describe your business need, financing goal, or advisory support request...':
    'Sobanura muri make icyo ubucuruzi bwawe bukeneye, intego y’inguzanyo cyangwa inama ukeneye...',
  'Sending…': 'Birimo koherezwa…',
  'Submit Inquiry': 'Ohereza Ubusabe',
  'Please enter your full name or business contact name.': 'Andika amazina yawe yombi cyangwa izina ry’ubucuruzi.',
  'Please enter a valid email address.': 'Andika imeri yemewe.',
  'Please enter your phone number.': 'Andika nimero yawe ya telefone.',
  'Please select a product or service.': 'Hitamo igicuruzwa cyangwa serivisi.',
  "We couldn't send your enquiry. Please check your connection and try again, or call {phone}.":
    'Ntitwashoboye kohereza ubusabe bwawe. Reba niba ufite interineti wongere ugerageze, cyangwa uhamagare {phone}.',

  // Phone number checks (shared with the loan forms)
  'Please use numbers only, e.g. 078 123 4567 or +250 78 123 4567.':
    'Koresha imibare gusa, urugero: 078 123 4567 cyangwa +250 78 123 4567.',
  'Please enter a complete international number, including the country code.':
    'Andika nimero mpuzamahanga yuzuye, harimo n’umubare w’igihugu.',
  'Rwandan numbers have 10 digits, e.g. 078 123 4567 (or +250 78 123 4567).':
    'Nimero zo mu Rwanda zigira imibare 10, urugero: 078 123 4567 (cyangwa +250 78 123 4567).',
  'Please enter a valid Rwandan mobile (078, 079, 072, 073) or landline number.':
    'Andika nimero ya telefone yo mu Rwanda yemewe (078, 079, 072, 073) cyangwa iya telefone yo mu nzu.',
  'Please enter a valid Rwandan mobile number starting with 078, 079, 072 or 073.':
    'Andika nimero ya telefone yo mu Rwanda yemewe itangirwa na 078, 079, 072 cyangwa 073.',

  /* ---------------------------------------------------------------- Footer */
  'Responsible lending, financial advisory, accounting, and debt counselling for SMEs, entrepreneurs, women, and young people.':
    'Inguzanyo zitangwa mu buryo bunoze, ubujyanama mu by’imari, ibaruramari n’ubujyanama ku myenda ku bigo bito n’ibiciriritse, ba rwiyemezamirimo, abagore n’urubyiruko.',
  'Explore': 'Ibice by’Urubuga',
  'Footer': 'Hasi ku rubuga',
  'Follow SIBONTA Finance Ltd on {network}': 'Kurikira SIBONTA Finance Ltd kuri {network}',
  '© {year} SIBONTA Finance Ltd. All rights reserved.': '© {year} SIBONTA Finance Ltd. Uburenganzira bwose burabitswe.',
  'Privacy Policy': 'Politiki yo Kurinda Amakuru Bwite',
  'Terms of Use': 'Amabwiriza yo Gukoresha Urubuga',
  'We use your details only to reply to your enquiry. See our':
    'Amakuru yawe tuyakoresha gusa mu gusubiza ubusabe bwawe. Reba',
  'All credit is subject to affordability assessment and applicable lending requirements.':
    'Inguzanyo zose zitangwa hashingiwe ku isuzuma ry’ubushobozi bwo kwishyura n’ibisabwa mu gutanga inguzanyo.',

  /* ---------------------------------------------------------------- WhatsApp button */
  'Chat with us on WhatsApp': 'Tuvugishe kuri WhatsApp',
  'Chat with SIBONTA Finance Ltd on WhatsApp (opens WhatsApp)': 'Vugisha SIBONTA Finance Ltd kuri WhatsApp (ifungura WhatsApp)',
  'Hello SIBONTA Finance Ltd, I would like to ask about your services.':
    'Muraho SIBONTA Finance Ltd, nifuzaga kubaza ibijyanye na serivisi zanyu.',

  /* ---------------------------------------------------------------- FAQs */
  'Frequently Asked Questions': 'Ibibazo Bikunze Kubazwa',
  'Clear answers about our loans, counselling, and accounting services':
    'Ibisubizo bisobanutse ku nguzanyo zacu, ubujyanama na serivisi z’ibaruramari',
  'Loan Eligibility': 'Ibisabwa ku Nguzanyo',
  'Debt Counselling': 'Ubujyanama ku Myenda',
  'Accounting & Audit': 'Ibaruramari n’Igenzura',
  'Close {title}': 'Funga {title}',

  'What are the core eligibility requirements for SME Working Capital and Individual Entrepreneur Loans?':
    'Ni ibihe bisabwa by’ingenzi kugira ngo umuntu ahabwe Inguzanyo y’Igishoro ku Bigo Bito n’Ibiciriritse cyangwa Inguzanyo ya Rwiyemezamirimo?',
  'Applicants must operate an active enterprise or small business with verifiable trading activity, identifiable cash flows, and a clear productive use of funds, such as purchasing stock, paying suppliers, covering operating expenses, or investing in equipment. Every facility undergoes a responsible affordability review so repayments align realistically with business revenue.':
    'Usaba agomba kuba afite ubucuruzi cyangwa ikigo gito gikora, gifite ibikorwa by’ubucuruzi bishobora kugenzurwa, amafaranga yinjira n’asohoka azwi, n’icyo amafaranga azakoreshwa gisobanutse, nko kugura ibicuruzwa, kwishyura ababigemura, amafaranga y’imikorere cyangwa kugura ibikoresho. Buri nguzanyo isuzumwa neza hagendewe ku bushobozi bwo kwishyura, kugira ngo kwishyura bihuze n’ibyo ubucuruzi bwinjiza koko.',
  'How does the Individual Salary Advance work and how is affordability assessed?':
    'Avansi ku Mushahara ikora ite, kandi ubushobozi bwo kwishyura busuzumwa bute?',
  'Our Individual Salary Advance provides short-term financing for eligible salaried employees, with repayment structured cleanly through scheduled salary deductions. Approval is strictly subject to income verification, net take-home affordability thresholds, and applicable lending requirements so your household obligations remain protected.':
    'Avansi ku Mushahara ni inguzanyo y’igihe gito ku bakozi bahembwa bujuje ibisabwa, yishyurwa hakatwa ku mushahara hakurikijwe gahunda izwi. Kwemererwa bishingira ku igenzura ry’umushahara, ku mushahara usigara nyuma yo gukatwa no ku bisabwa mu gutanga inguzanyo, kugira ngo ibyo urugo rwawe rukenera bikomeze kurindwa.',
  'When can a business qualify for an Emergency Business Recovery Loan?':
    'Ni ryari ubucuruzi bushobora guhabwa Inguzanyo yo Kuzahura Ubucuruzi mu Bihe Bidasanzwe?',
  'Emergency Business Recovery Loans are designed for viable enterprises experiencing temporary cash-flow pressure or unexpected operational disruptions. We review your underlying business model, short-term recovery plan, and realistic cash generation so the facility restores normal trading rather than adding unsustainable debt.':
    'Inguzanyo yo Kuzahura Ubucuruzi igenewe ubucuruzi bushoboka buhuye n’ibibazo by’igihe gito by’amafaranga cyangwa ibihagarika imikorere bitunguranye. Dusuzuma uko ubucuruzi bwawe bukora, gahunda yawe yo kuzahuka mu gihe gito n’amafaranga ushobora kwinjiza koko, kugira ngo inguzanyo isubize ubucuruzi ku murongo aho kubwongerera imyenda idashobora kwishyurwa.',
  'Do women and young entrepreneurs need prior formal financial statements to apply?':
    'Ese abagore n’urubyiruko rwiyemezamirimo bagomba kuba bafite raporo z’imari zemewe mbere yo gusaba?',
  'While established SMEs benefit from formal financial statements, we recognize that many women-led ventures and young entrepreneurs start with informal records. Where needed, our Business Advisory and Bookkeeping teams help organize your cash-flow records and financial plan alongside your credit assessment.':
    'Nubwo ibigo bimaze igihe byungukira kuri raporo z’imari zemewe, tuzi ko imishinga myinshi iyobowe n’abagore n’urubyiruko itangirana n’inyandiko zitari iz’umwuga. Aho bikenewe, amatsinda yacu y’ubujyanama mu bucuruzi n’ay’ibaruramari agufasha gutunganya inyandiko z’amafaranga yawe n’igenamigambi ry’imari mu gihe dusuzuma ubusabe bwawe bw’inguzanyo.',
  'What happens step by step during SIBONTA’s Debt Counselling process?':
    'Ni iki gikorwa intambwe ku yindi mu bujyanama ku myenda bwa SIBONTA?',
  'Our process begins with a confidential debt assessment mapping all existing obligations, income sources, and essential living or operating costs. Next, an advisor works with you to build a realistic budget and prioritized repayment schedule, equipping you with practical debt management practices to regain stability.':
    'Dutangira n’isesengura ry’ibanga ry’imyenda yawe, tureba imyenda yose ufite, aho amafaranga yawe aturuka n’ibyo ukenera by’ingenzi mu buzima cyangwa mu mikorere. Hanyuma, umujyanama afatanya nawe gutegura ingengo y’imari ishoboka na gahunda yo kwishyura ishyira imbere iby’ingenzi, akaguha uburyo bufatika bwo gucunga imyenda kugira ngo wongere kugira umutekano mu by’imari.',
  'Can individuals or businesses use Debt Counselling even without an active SIBONTA loan?':
    'Ese abantu cyangwa ubucuruzi badafite inguzanyo muri SIBONTA bashobora guhabwa ubujyanama ku myenda?',
  'Yes. Debt Counselling is available both as a standalone support service for individuals and businesses facing financial pressure, and alongside our lending review when applicants need to stabilize existing commitments before taking on new credit.':
    'Yego. Ubujyanama ku myenda butangwa nka serivisi yihariye ku bantu n’ubucuruzi bafite ibibazo by’imari, ndetse no mu gihe dusuzuma ubusabe bw’inguzanyo, iyo usaba akeneye kubanza gutunganya imyenda asanzwe afite mbere yo gufata indi nguzanyo.',
  'What is included in your Accounting, Bookkeeping, and Financial Statements Preparation services?':
    'Ni iki kiri muri serivisi zanyu z’ibaruramari, kubika inyandiko z’imari no gutegura raporo z’imari?',
  'We handle day-to-day recording of financial transactions, maintaining organized accounting ledgers, reconciling accounts, and preparing accurate Financial Statements. This gives business owners clear visibility into performance and position, and builds reliable documentation for lenders, partners, and tax compliance.':
    'Twandika ibikorwa by’imari bya buri munsi, tubika ibitabo by’ibaruramari biri ku murongo, duhuza konti kandi dutegura raporo z’imari zidafite amakosa. Ibi bifasha ba nyir’ubucuruzi kumenya neza uko bwitwara n’aho buhagaze, kandi bigatanga inyandiko zizewe ku batanga inguzanyo, abafatanyabikorwa no kubahiriza ibijyanye n’imisoro.',
  'How does SIBONTA support SMEs with Payroll Management?':
    'SIBONTA ifasha ite ibigo bito n’ibiciriritse mu micungire y’imishahara?',
  'Our Payroll Management service covers accurate periodic payroll calculations, structured employee salary schedules, statutory deduction tracking, and clean payroll reporting. This helps growing employers stay compliant and pay teams reliably on time.':
    'Serivisi yacu y’imicungire y’imishahara ikubiyemo kubara neza imishahara buri gihe, urutonde rw’imishahara y’abakozi ruteguwe neza, gukurikirana imisanzu iteganywa n’amategeko na raporo z’imishahara zisobanutse. Ibi bifasha abakoresha kubahiriza amategeko no guhemba abakozi ku gihe.',
  'How are your Accounting and Auditing Services delivered and regulated?':
    'Serivisi zanyu z’ibaruramari n’igenzura ry’imari zitangwa zite, kandi zigenzurwa zite?',
  'We provide structured accounting support across SMEs and growing organizations. Where independent audit services are required, they are conducted only where appropriately authorized and strictly in accordance with applicable professional and regulatory requirements.':
    'Dutanga ubufasha buteguwe neza mu ibaruramari ku bigo bito n’ibiciriritse n’imiryango iri gutera imbere. Iyo hakenewe igenzura ry’imari ryigenga, rikorwa gusa aho twabiherewe uburenganzira kandi hakurikijwe byimazeyo amabwiriza y’umwuga n’ay’inzego zibishinzwe.',

  /* Loan application forms (see rw-loan.ts) */
  ...RW_LOAN,
  /* IT Solutions portal (see rw-it.ts) */
  ...RW_IT,
};
