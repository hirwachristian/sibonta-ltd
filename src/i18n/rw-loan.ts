/**
 * Kinyarwanda for the two loan application forms (Quick and Full). Same rules as rw.ts:
 * left = exact English text on the website, right = Kinyarwanda. DRAFT, to be checked by a
 * native speaker. The declarations are legal text: please have them reviewed carefully.
 *
 * Answers are still sent to SIBONTA in English, whatever language the applicant uses.
 */
export const RW_LOAN: Record<string, string> = {
  /* ---------------------------------------------------------------- Loan form: window & steps */
  'Quick Loan Application Form': 'Ifishi yo Gusaba Inguzanyo Yihuse',
  'Loan Application Form': 'Ifishi yo Gusaba Inguzanyo',
  'SIBONTA Finance Ltd · Finance Today • Better Tomorrow': 'SIBONTA Finance Ltd · Imari Uyu Munsi • Ejo Heza',
  'SIBONTA Finance Ltd · Simple, quick and takes about 5 to 7 minutes':
    'SIBONTA Finance Ltd · Biroroshye, birihuta kandi bifata iminota 5 kugeza kuri 7',
  'Close loan application': 'Funga ifishi yo gusaba inguzanyo',
  'Step {n} of {total}': 'Intambwe ya {n} muri {total}',
  'Your progress is saved in this browser tab': 'Ibyo umaze kuzuza bibitswe muri iyi paji',
  'Getting started': 'Gutangira',
  'How much would you like to borrow?': 'Urashaka kuguza amafaranga angahe?',
  'Enter the amount first. We will open the application form that fits your request.':
    'Banza wandike amafaranga ukeneye. Turafungura ifishi ijyanye n’ubusabe bwawe.',
  'Loan amount you want to request (RWF)': 'Amafaranga y’inguzanyo ushaka gusaba (RWF)',
  'Quick Loan Application': 'Gusaba Inguzanyo Yihuse',
  'Full Loan Application': 'Gusaba Inguzanyo mu Buryo Burambuye',
  'Up to {amount}': 'Kugeza kuri {amount}',
  'Above {amount}': 'Hejuru ya {amount}',
  '5 short sections. Takes about 5 to 7 minutes.': 'Ibice 5 bigufi. Bifata iminota 5 kugeza kuri 7.',
  'Detailed form with income, business, guarantor and collateral details.':
    'Ifishi irambuye ikubiyemo amakuru ku mafaranga winjiza, ubucuruzi, umwishingizi n’ingwate.',
  'Please enter the amount you would like to request.': 'Andika amafaranga ushaka gusaba.',
  'Section {n}': 'Igice cya {n}',
  'Please complete the highlighted fields to continue.': 'Uzuza ahagaragajwe kugira ngo ukomeze.',
  'We couldn’t send your application.': 'Ntitwashoboye kohereza ubusabe bwawe.',
  'Please check your internet connection and try again. If the problem continues, call {phone} or email {email}.':
    'Reba niba ufite interineti wongere ugerageze. Ikibazo nigikomeza, hamagara {phone} cyangwa wandikire {email}.',
  'Details:': 'Ibisobanuro:',
  'Your information is sent securely and used only to assess and manage your application. Read our':
    'Amakuru yawe yoherezwa mu buryo bwizewe kandi akoreshwa gusa mu gusuzuma no gucunga ubusabe bwawe. Soma',
  'and': 'na',
  'Something went wrong.': 'Habayeho ikibazo.',
  'We could not confirm that this was sent by a person. Please wait a moment and try again, or contact us by phone or WhatsApp.':
    'Ntitwashoboye kwemeza ko ibi byoherejwe n’umuntu. Tegereza gato wongere ugerageze, cyangwa uduhamagare cyangwa utwandikire kuri WhatsApp.',
  'Back': 'Subira Inyuma',
  'Continue': 'Komeza',
  'Start Quick Application': 'Tangira Gusaba Inguzanyo Yihuse',
  'Start Full Application': 'Tangira Gusaba mu Buryo Burambuye',
  'Submit Application': 'Ohereza Ubusabe',
  'Application submitted': 'Ubusabe bwoherejwe',
  'Thank you. Your loan application has been sent to SIBONTA Finance Ltd. A loan officer will contact you to discuss next steps and collect your supporting documents.':
    'Murakoze. Ubusabe bwanyu bw’inguzanyo bwoherejwe kuri SIBONTA Finance Ltd. Umukozi ushinzwe inguzanyo azabahamagara kugira ngo muganire ku bikurikiraho kandi akire ibyangombwa byanyu.',
  'Your application reference': 'Nimero y’ubusabe bwawe',
  'Questions? Call': 'Ufite ikibazo? Hamagara',
  'or email': 'cyangwa wandikire',
  'Back to website': 'Subira ku rubuga',

  /* ---------------------------------------------------------------- Loan form: fields & choices */
  'Select…': 'Hitamo…',
  'Loading…': 'Birimo gufunguka…',
  'Entry {n}': 'Icyanditswe cya {n}',
  'Remove': 'Kuraho',
  'Add an entry': 'Ongeraho',
  'Add another entry': 'Ongeraho ikindi',
  'This field is required.': 'Aha ngaha ni ngombwa kuhuzuza.',
  'Please agree to the declaration to submit.': 'Emeza ibyo wiyemeje kugira ngo wohereze.',
  'Please agree to the declarations to submit.': 'Emeza ibyo wiyemeje kugira ngo wohereze.',
  'Yes': 'Yego',
  'No': 'Oya',
  'Other': 'Ibindi',
  'Please specify': 'Sobanura',
  'Please explain': 'Sobanura',
  'Please give details': 'Tanga ibisobanuro',

  // Hints shared by both forms
  'Rwandan mobile, e.g. 078 123 4567 or +250 78 123 4567': 'Telefone yo mu Rwanda, urugero: 078 123 4567 cyangwa +250 78 123 4567',
  '16-digit National ID, or passport number': 'Indangamuntu y’imibare 16, cyangwa nimero ya pasiporo',
  'e.g. 1 1990 8 0012345 0 67': 'urugero: 1 1990 8 0012345 0 67',

  // ID, date and amount checks
  'A Rwandan National ID has 16 digits (you entered {count}).': 'Indangamuntu yo mu Rwanda igira imibare 16 (wanditse {count}).',
  'This National ID number is not valid. Please check the first digit.':
    'Iyi nimero y’indangamuntu ntiyemewe. Reba umubare wa mbere.',
  'This National ID number is not valid. Please check the year of birth digits.':
    'Iyi nimero y’indangamuntu ntiyemewe. Reba imibare y’umwaka w’amavuko.',
  'This National ID number is not valid. Please check it against your ID card.':
    'Iyi nimero y’indangamuntu ntiyemewe. Yigereranye n’indangamuntu yawe.',
  'The year in this ID ({year}) does not match the date of birth entered.':
    'Umwaka uri kuri iyi ndangamuntu ({year}) ntuhuye n’itariki y’amavuko wanditse.',
  'This ID belongs to a female holder, but Male was selected. Please check both.':
    'Iyi ndangamuntu ni iy’umugore, ariko wahisemo Gabo. Reba byombi.',
  'This ID belongs to a male holder, but Female was selected. Please check both.':
    'Iyi ndangamuntu ni iy’umugabo, ariko wahisemo Gore. Reba byombi.',
  'Enter a 16-digit National ID, or a passport number (6 to 9 letters and numbers).':
    'Andika indangamuntu y’imibare 16, cyangwa nimero ya pasiporo (inyuguti n’imibare 6 kugeza kuri 9).',
  'Please enter a valid date.': 'Andika itariki yemewe.',
  'Date of birth cannot be in the future.': 'Itariki y’amavuko ntishobora kuba iri imbere.',
  'Applicants must be at least {age} years old.': 'Usaba agomba kuba afite nibura imyaka {age}.',
  'Please check the year of birth.': 'Reba umwaka w’amavuko.',
  'Please give a different number from your mobile.': 'Tanga indi nimero itandukanye n’iya telefone yawe ngendanwa.',
  'The guarantor must be a different person from the applicant.': 'Umwishingizi agomba kuba atari wowe usaba.',
  'Please give the guarantor’s own number, not yours.': 'Tanga nimero y’umwishingizi ubwe, si iyawe.',
  'This must match the full name you entered in Section 2.': 'Bigomba guhura n’amazina yombi wanditse mu Gice cya 2.',
  'This must match the ID / passport number you entered in Section 2.':
    'Bigomba guhura na nimero y’indangamuntu / pasiporo wanditse mu Gice cya 2.',
  'This must match the full name you entered in Section 1.': 'Bigomba guhura n’amazina yombi wanditse mu Gice cya 1.',
  'Please sign with the same full name you entered in Section 1.': 'Shyira umukono ukoresheje amazina yombi wanditse mu Gice cya 1.',
  'Amounts up to RWF 1,000,000 use the Quick Loan Application. Go back to the first screen to switch.':
    'Amafaranga atarenze RWF 1,000,000 asabwa hakoreshejwe ifishi y’Inguzanyo Yihuse. Subira ku ipaji ya mbere kugira ngo uhindure.',
  'For more than RWF 1,000,000, go back to the first screen to switch to the full application.':
    'Ku mafaranga arenze RWF 1,000,000, subira ku ipaji ya mbere uhindure ujye ku ifishi irambuye.',
  'Please enter the amount you need.': 'Andika amafaranga ukeneye.',

  /* ---------------------------------------------------------------- Full form: 1. Loan product */
  'Loan Product & Application Details': 'Ubwoko bw’Inguzanyo n’Ibisobanuro by’Ubusabe',
  'Tell us which product you are applying for and how you plan to use it.':
    'Tubwire ubwoko bw’inguzanyo usaba n’uko uteganya kuyikoresha.',
  'Loan product': 'Ubwoko bw’inguzanyo',
  'SME Working Capital Loan': 'Inguzanyo y’Igishoro ku Bigo Bito n’Ibiciriritse',
  'Emergency Business Recovery Loan': 'Inguzanyo yo Kuzahura Ubucuruzi mu Bihe Bidasanzwe',
  'Individual Entrepreneur Loan': 'Inguzanyo ya Rwiyemezamirimo ku Giti Cye',
  'Other product (please specify)': 'Ubundi bwoko (bisobanure)',
  'Amount requested (RWF)': 'Amafaranga asabwa (RWF)',
  'Requested loan term (months)': 'Igihe cy’inguzanyo usaba (amezi)',
  'Preferred disbursement date': 'Itariki wifuza guhabwa amafaranga',
  'Purpose of loan / use of funds': 'Icyo inguzanyo igenewe / uko amafaranga azakoreshwa',
  'Repayment frequency': 'Uko uzajya wishyura',
  'Monthly': 'Buri kwezi',
  'Weekly': 'Buri cyumweru',
  'Other repayment frequency': 'Ubundi buryo bw’igihe cyo kwishyura',
  'Preferred repayment method': 'Uburyo wifuza kwishyuramo',
  'Salary deduction': 'Gukatwa ku mushahara',
  'Bank transfer': 'Kohereza binyuze kuri banki',
  'Mobile money': 'Mobile money',
  'Other repayment method': 'Ubundi buryo bwo kwishyura',

  /* ---------------------------------------------------------------- Full form: 2. Personal */
  'Applicant Personal Details': 'Umwirondoro w’Usaba',
  'Please enter your details exactly as they appear on your ID.':
    'Andika amakuru yawe uko ari ku ndangamuntu yawe.',
  'Full name (as on ID)': 'Amazina yombi (uko ari ku ndangamuntu)',
  'National ID / Passport number': 'Nimero y’indangamuntu / pasiporo',
  'Date of birth': 'Itariki y’amavuko',
  'Gender': 'Igitsina',
  'Female': 'Gore',
  'Male': 'Gabo',
  'Prefer not to say': 'Sinshaka kubivuga',
  'Nationality': 'Ubwenegihugu',
  'e.g. Rwandan': 'urugero: Umunyarwanda',
  'Marital status': 'Irangamimerere',
  'Single': 'Ingaragu',
  'Married': 'Arubatse',
  'Divorced': 'Yatandukanye n’uwo bashakanye',
  'Widowed': 'Umupfakazi',
  'Spouse’s full name': 'Amazina yombi y’uwo mwashakanye',
  'Number of dependants': 'Umubare w’abo utunze',
  'Mobile telephone': 'Telefone igendanwa',
  'Alternative telephone': 'Indi telefone',
  'Email address': 'Imeri',
  'Residential address (Village/Umudugudu, Cell, Sector)': 'Aho utuye (Umudugudu, Akagari, Umurenge)',
  'District / Province / City': 'Akarere / Intara / Umujyi',
  'Years at current address': 'Imyaka umaze aho utuye',
  'Accommodation': 'Inzu utuyemo',
  'Owned': 'Iyanjye',
  'Rented': 'Ndayikodesha',
  'Family': 'Iy’umuryango',
  'Employer-provided': 'Nayihawe n’umukoresha',

  /* ---------------------------------------------------------------- Full form: 3. Employment */
  'Employment & Income Details': 'Akazi n’Amafaranga Winjiza',
  'Your income helps us recommend a repayment you can comfortably afford.':
    'Amafaranga winjiza adufasha kukugira inama ku buryo bwo kwishyura ushobora nta mananiza.',
  'Employer / business name': 'Izina ry’umukoresha / ry’ubucuruzi',
  'Occupation / job title': 'Umwuga / umwanya ukoraho',
  'Employment type': 'Ubwoko bw’akazi',
  'Permanent': 'Uhoraho',
  'Contract': 'Amasezerano y’igihe gito',
  'Self-employed': 'Ndikorera',
  'Casual': 'Ka nyakabyizi',
  'Employment / business start date': 'Itariki watangiriye akazi / ubucuruzi',
  'Employer contact person and telephone': 'Uwo twavugana ku kazi na telefone ye',
  'Employer / business physical address': 'Aho umukoresha / ubucuruzi buherereye',
  'Gross monthly salary / business income (RWF)': 'Umushahara mbumbe cyangwa ibyo ubucuruzi bwinjiza buri kwezi (RWF)',
  'Net monthly salary / income (RWF)': 'Umushahara usigara cyangwa inyungu buri kwezi (RWF)',
  'Other monthly income and source (RWF)': 'Andi mafaranga winjiza buri kwezi n’aho aturuka (RWF)',
  'Monthly household expenses (RWF)': 'Amafaranga urugo rukoresha buri kwezi (RWF)',
  'Salary paid through bank?': 'Umushahara unyura kuri banki?',
  'If yes, which bank?': 'Niba ari yego, ni iyihe banki?',
  'Retirement date (if applicable)': 'Itariki y’izabukuru (niba bihari)',

  /* ---------------------------------------------------------------- Full form: 4. Business */
  'Business Details': 'Amakuru ku Bucuruzi',
  'Required for business loans and self-employed applicants.':
    'Ni ngombwa ku nguzanyo z’ubucuruzi no ku basaba bikorera.',
  'Registered business name': 'Izina ry’ubucuruzi ryanditswe',
  'Registration / TIN number': 'Nimero y’iyandikwa / TIN',
  'Business type / sector': 'Ubwoko bw’ubucuruzi / urwego',
  'Date business started': 'Itariki ubucuruzi bwatangiriye',
  'Business location': 'Aho ubucuruzi buherereye',
  'Ownership': 'Nyirabwo',
  'Sole proprietor': 'Nyirabwo ari umwe',
  'Partnership': 'Ubufatanye',
  'Company': 'Kompanyi',
  'Cooperative': 'Koperative',
  'Owner(s) / directors and contact details': 'Ba nyirabwo / abayobozi n’uko babonwa',
  'Average monthly sales / turnover (RWF)': 'Ibicuruzwa bigurishwa ugereranyije buri kwezi (RWF)',
  'Average monthly operating costs (RWF)': 'Amafaranga y’imikorere ugereranyije buri kwezi (RWF)',
  'Average monthly net profit (RWF)': 'Inyungu isigara ugereranyije buri kwezi (RWF)',
  'Number of employees': 'Umubare w’abakozi',
  'Main suppliers / customers': 'Abagemura n’abakiriya b’ingenzi',

  /* ---------------------------------------------------------------- Full form: 5. Existing loans */
  'Existing Loans & Repayment Plan': 'Inguzanyo Usanganywe na Gahunda yo Kwishyura',
  'List any loans you are currently repaying, then tell us how you will repay this one.':
    'Andika inguzanyo zose uri kwishyura ubu, hanyuma utubwire uko uzishyura iyi.',
  'Existing loans and financial commitments': 'Inguzanyo usanganywe n’indi myenda',
  'Leave empty if you have no existing loans.': 'Hasige ubusa niba nta nguzanyo ufite.',
  'Lender / institution': 'Uwatanze inguzanyo / ikigo',
  'Outstanding balance (RWF)': 'Amafaranga asigaye kwishyurwa (RWF)',
  'Monthly instalment (RWF)': 'Ayo wishyura buri kwezi (RWF)',
  'Maturity date': 'Itariki irangiriraho',
  'Security / guarantor': 'Ingwate / umwishingizi',
  'Any loan arrears, defaults or court judgments?': 'Waba ufite ibirarane, inguzanyo utishyuye cyangwa imanza?',
  'Any guarantees given for another person’s loan?': 'Waba warishingiye inguzanyo y’undi muntu?',
  'Source of repayment': 'Aho amafaranga yo kwishyura azava',
  'e.g. Monthly salary, business sales': 'urugero: umushahara wa buri kwezi, ibicuruzwa bigurishwa',
  'Expected monthly repayment amount (RWF)': 'Amafaranga uteganya kwishyura buri kwezi (RWF)',
  'Repayment date / cycle': 'Itariki / igihe cyo kwishyura',
  'e.g. 28th of each month': 'urugero: tariki 28 za buri kwezi',
  'Secondary source of repayment': 'Ahandi amafaranga yo kwishyura yava',
  'Bank / mobile money provider': 'Banki / sosiyete ya mobile money',
  'Account / wallet name': 'Izina rya konti',

  /* ---------------------------------------------------------------- Full form: 6. Guarantor & collateral */
  'Guarantor & Collateral': 'Umwishingizi n’Ingwate',
  'Only complete if a guarantor or security is required or offered.':
    'Uzuza gusa niba umwishingizi cyangwa ingwate bikenewe cyangwa ubitanga.',
  'Are you proposing a guarantor?': 'Hari umwishingizi utanga?',
  'Guarantor full name': 'Amazina yombi y’umwishingizi',
  'Guarantor National ID / Passport number': 'Nimero y’indangamuntu / pasiporo y’umwishingizi',
  'Relationship to applicant': 'Isano afitanye n’usaba',
  'Guarantor mobile telephone / email': 'Telefone cyangwa imeri by’umwishingizi',
  '078 123 4567 or name@example.com': '078 123 4567 cyangwa izina@example.com',
  'Employer / business and occupation': 'Umukoresha / ubucuruzi n’umwuga',
  'Guarantor monthly net income (RWF)': 'Amafaranga umwishingizi asigarana buri kwezi (RWF)',
  'Guarantor residential address': 'Aho umwishingizi atuye',
  'Nature and limit of guarantee (if agreed)': 'Ubwoko n’urugero rw’ubwishingizi (niba byemeranyijweho)',
  'Are you offering collateral / security?': 'Hari ingwate utanga?',
  'Collateral / security offered': 'Ingwate utanga',
  'Asset / security description': 'Ibisobanuro by’umutungo / ingwate',
  'Owner and ID': 'Nyirawo n’indangamuntu ye',
  'Estimated value (RWF)': 'Agaciro kagereranyijwe (RWF)',
  'Documents / location': 'Ibyangombwa / aho biherereye',
  'Is the asset already pledged / mortgaged?': 'Uyu mutungo usanzwe watanzweho ingwate?',
  'Other security proposed': 'Indi ngwate utanga',

  /* ---------------------------------------------------------------- Full form: 7. Documents & declaration */
  'Documents & Declaration': 'Ibyangombwa n’Ibyo Wiyemeza',
  'Confirm the documents you can provide, then review and sign the declaration.':
    'Emeza ibyangombwa ushobora gutanga, hanyuma usome kandi usinye ibyo wiyemeza.',
  'Documents I can provide': 'Ibyangombwa nshobora gutanga',
  'Our team will contact you to collect copies. Submitting an application does not guarantee approval.':
    'Abakozi bacu bazakuvugisha kugira ngo bakire kopi. Kohereza ubusabe ntibivuze ko bwemewe.',
  'National ID / passport copy': 'Kopi y’indangamuntu / pasiporo',
  'Recent passport-size photo (if requested)': 'Ifoto ngufi iheruka (niba isabwe)',
  'Proof of residence': 'Icyemeza aho utuye',
  'Recent payslips / employment letter': 'Impapuro z’imishahara ziheruka / icyemezo cy’akazi',
  'Bank or mobile money statements': 'Raporo za konti ya banki cyangwa mobile money',
  'Business registration / TIN (business loan)': 'Icyemezo cy’iyandikwa ry’ubucuruzi / TIN (inguzanyo y’ubucuruzi)',
  'Cash-flow / sales records': 'Inyandiko z’amafaranga yinjira n’asohoka / z’ibyagurishijwe',
  'Existing loan statements': 'Raporo z’inguzanyo usanganywe',
  'Collateral ownership / valuation documents': 'Ibyangombwa by’ubutunzi / by’agaciro k’ingwate',
  'Guarantor ID and income evidence': 'Indangamuntu y’umwishingizi n’icyemeza amafaranga yinjiza',
  'Other supporting documents': 'Ibindi byangombwa',
  'I have read and agree to all the declarations above': 'Nasomye kandi nemeye ibyo niyemeje byose biri haruguru',
  'Applicant full name (electronic signature)': 'Amazina yombi y’usaba (umukono w’ikoranabuhanga)',
  'Type your full name exactly as entered in Section 2.': 'Andika amazina yawe yombi uko wayanditse mu Gice cya 2.',

  // Full-form declarations (legal text: review carefully)
  'I declare that the information and documents provided in this application are true, accurate and complete to the best of my knowledge. I understand that material omissions or false information may result in rejection or other action permitted by law.':
    'Ndemeza ko amakuru n’ibyangombwa natanze muri ubu busabe ari ukuri, nta makosa kandi byuzuye uko mbizi. Nzi ko kugira ibyo nirengagiza cyangwa gutanga amakuru y’ibinyoma bishobora gutuma ubusabe bwanjye bwangwa cyangwa hagafatwa izindi ngamba ziteganywa n’amategeko.',
  'I authorise Sibonta Finance Ltd, subject to applicable law and regulatory requirements, to verify the information supplied, contact my employer, business references, financial institutions and proposed guarantors where relevant, and obtain or share credit information with authorised credit reference agencies and competent authorities for credit assessment, administration, recovery, audit and regulatory purposes.':
    'Mpaye Sibonta Finance Ltd uburenganzira, hakurikijwe amategeko n’amabwiriza abigenga, bwo kugenzura amakuru natanze, kuvugana n’umukoresha wanjye, abanzi mu bucuruzi, ibigo by’imari n’abishingizi natanze aho bikenewe, no kubona cyangwa gusangira amakuru ku myenda n’ibigo byemewe bitanga amakuru ku myenda n’inzego zibifitiye ububasha, hagamijwe gusuzuma ubusabe bw’inguzanyo, kuyicunga, kuyishyuza, igenzura no kubahiriza amabwiriza.',
  'I understand that Sibonta Finance Ltd will assess my ability to repay, may request additional information, and may approve, decline or offer different terms. Approval, disbursement, interest, fees, penalties, insurance (if any), repayment schedule and security requirements will be set out in the Key Facts Statement, loan offer and/or loan agreement provided before I accept the facility.':
    'Nzi ko Sibonta Finance Ltd izasuzuma ubushobozi bwanjye bwo kwishyura, ishobora gusaba andi makuru, kandi ishobora kwemera, kwanga cyangwa gutanga andi mabwiriza. Iyemezwa, itangwa ry’amafaranga, inyungu, amafaranga ya serivisi, ibihano, ubwishingizi (niba buhari), gahunda yo kwishyura n’ibisabwa ku ngwate bizasobanurwa mu Nyandiko y’Ingingo z’Ingenzi (Key Facts Statement), mu cyifuzo cy’inguzanyo no/cyangwa mu masezerano y’inguzanyo nzahabwa mbere yo kwemera inguzanyo.',
  'I confirm that I have had the opportunity to ask questions and that I will review the applicable Key Facts Statement and loan agreement before signing them. I understand that this application alone is not a loan agreement and does not itself create an obligation for Sibonta Finance Ltd to lend.':
    'Ndemeza ko nahawe umwanya wo kubaza ibibazo kandi ko nzasoma Inyandiko y’Ingingo z’Ingenzi n’amasezerano y’inguzanyo mbere yo kuyasinya. Nzi ko ubu busabe bwonyine atari amasezerano y’inguzanyo kandi ko ubwabwo budategeka Sibonta Finance Ltd gutanga inguzanyo.',
  'I consent to the processing of my personal information for the purposes described above, in accordance with applicable data protection and privacy requirements. I understand that I may contact Sibonta Finance Ltd to ask questions about the handling of my information.':
    'Nemeye ko amakuru yanjye bwite akoreshwa ku mpamvu zavuzwe haruguru, hakurikijwe amategeko arengera amakuru bwite n’ubuzima bwite. Nzi ko nshobora kwegera Sibonta Finance Ltd nkabaza uko amakuru yanjye akoreshwa.',

  /* ---------------------------------------------------------------- Quick form */
  'Personal Information': 'Umwirondoro',
  'Please enter your details exactly as they appear on your National ID.':
    'Andika amakuru yawe uko ari ku ndangamuntu yawe.',
  'Application date': 'Itariki y’ubusabe',
  'Full name': 'Amazina yombi',
  'National ID number': 'Nimero y’indangamuntu',
  'Mobile number': 'Nimero ya telefone',
  'District': 'Akarere',
  'Sector': 'Umurenge',
  'Cell': 'Akagari',
  'Village (Umudugudu)': 'Umudugudu',
  'Choose a district first': 'Banza uhitemo akarere',
  'Choose a sector first': 'Banza uhitemo umurenge',
  'Choose a cell first': 'Banza uhitemo akagari',
  'Please enter the name of your sector.': 'Andika izina ry’umurenge wawe.',
  'Please enter the name of your cell.': 'Andika izina ry’akagari kawe.',
  'Please enter the name of your village.': 'Andika izina ry’umudugudu wawe.',
  'Please choose your sector from the list.': 'Hitamo umurenge wawe ku rutonde.',
  'Please choose your cell from the list.': 'Hitamo akagari kawe ku rutonde.',
  'Please choose your village from the list.': 'Hitamo umudugudu wawe ku rutonde.',
  'Employment / business': 'Akazi / ubucuruzi',
  'Salaried': 'Mpembwa umushahara',
  'Email address (optional)': 'Imeri (si ngombwa)',
  'We will send your confirmation here.': 'Tuzakoherereza icyemezo kuri iyi imeri.',

  'Loan Request': 'Ubusabe bw’Inguzanyo',
  'Tell us how much you need, for how long and what it is for.':
    'Tubwire amafaranga ukeneye, igihe uzayamarana n’icyo azakoreshwa.',
  'Loan amount requested (RWF)': 'Amafaranga y’inguzanyo usaba (RWF)',
  'Quick loans are for up to RWF 1,000,000.': 'Inguzanyo yihuse ni iy’amafaranga atarenze RWF 1,000,000.',
  'Preferred repayment period': 'Igihe wifuza kwishyuramo',
  '1 month': 'Ukwezi 1',
  '2 months': 'Amezi 2',
  '3 months': 'Amezi 3',
  '4 months': 'Amezi 4',
  '5 months': 'Amezi 5',
  '6 months': 'Amezi 6',
  'Loans are for up to 6 months.': 'Inguzanyo zitangwa ku gihe kitarenze amezi 6.',
  'Purpose': 'Icyo inguzanyo igenewe',
  'Business': 'Ubucuruzi',
  'Emergency': 'Ikibazo cyihutirwa',
  'Education': 'Amashuri',
  'Personal': 'Ibyanjye bwite',
  'If other, please specify': 'Niba ari ibindi, bisobanure',

  'Financial Information': 'Amakuru ku Mari',
  'Your monthly figures help us offer a repayment you can comfortably afford.':
    'Imibare yawe ya buri kwezi idufasha kuguha uburyo bwo kwishyura ushobora nta mananiza.',
  'Main monthly income (RWF)': 'Amafaranga y’ingenzi winjiza buri kwezi (RWF)',
  'Other monthly income, if any (RWF)': 'Andi mafaranga winjiza buri kwezi, niba ahari (RWF)',
  'Existing loan repayments per month (RWF)': 'Ayo wishyura ku nguzanyo usanganywe buri kwezi (RWF)',
  'Enter 0 if you have no loans.': 'Andika 0 niba nta nguzanyo ufite.',
  'Other major monthly expenses (RWF)': 'Andi mafaranga manini ukoresha buri kwezi (RWF)',

  'Repayment Information': 'Amakuru yo Kwishyura',
  'Tell us how much you can repay each month and where the money will come from.':
    'Tubwire amafaranga ushobora kwishyura buri kwezi n’aho azava.',
  'Expected monthly repayment capacity (RWF)': 'Ubushobozi bwo kwishyura buri kwezi (RWF)',
  'Repayment source': 'Aho amafaranga yo kwishyura azava',
  'Salary': 'Umushahara',

  'Applicant’s Declaration': 'Ibyo Usaba Yiyemeza',
  'Please read the declaration, then sign and choose how we should contact you.':
    'Soma ibyo wiyemeza, hanyuma usinye kandi uhitemo uko twakuvugisha.',
  'I confirm that the information provided is true and accurate to the best of my knowledge. I understand that submitting this application does not guarantee loan approval. I authorise SIBONTA Finance Ltd to verify the information provided and carry out the necessary credit assessment in accordance with applicable laws and regulations.':
    'Ndemeza ko amakuru natanze ari ukuri kandi nta makosa arimo uko mbizi. Nzi ko kohereza ubu busabe bitavuze ko inguzanyo yemewe. Mpaye SIBONTA Finance Ltd uburenganzira bwo kugenzura amakuru natanze no gukora isuzuma ry’inguzanyo rikenewe hakurikijwe amategeko n’amabwiriza abigenga.',
  'I have read and agree to this declaration': 'Nasomye kandi nemeye ibi niyemeje',
  'Applicant’s name': 'Amazina y’usaba',
  'Signature (type your full name)': 'Umukono (andika amazina yawe yombi)',
  'Your typed name is your electronic signature. A thumbprint can be taken at our office if needed.':
    'Amazina wanditse ni wo mukono wawe w’ikoranabuhanga. Igikumwe gishobora gufatirwa ku biro byacu bibaye ngombwa.',
  'Date': 'Itariki',
  'Preferred contact method': 'Uko wifuza ko tukuvugisha',
  'Call': 'Guhamagara',
  'SMS': 'Ubutumwa bugufi (SMS)',
  'WhatsApp': 'WhatsApp',

  /* ---------------------------------------------------------------- Repayment simulator */
  'Repayment simulator': 'Igereranya ry’ukwishyura',
  '{amount} over 1 month at {rate}% interest a month': '{amount} mu kwezi 1, ku nyungu ya {rate}% buri kwezi',
  '{amount} over {n} months at {rate}% interest a month': '{amount} mu mezi {n}, ku nyungu ya {rate}% buri kwezi',
  'Loan amount': 'Amafaranga y’inguzanyo',
  'Repayment period': 'Igihe cyo kwishyura',
  '{n} months': 'Amezi {n}',
  'Use my application figures': 'Koresha imibare y’ubusabe bwanjye',
  'Monthly payment': 'Ubwishyu bwa buri kwezi',
  'Total interest': 'Inyungu yose',
  'Total to repay': 'Amafaranga yose yo kwishyura',
  'Amount borrowed': 'Amafaranga yagujijwe',
  'Interest': 'Inyungu',
  'This payment is about {pct}% of the monthly income you entered.':
    'Ubu bwishyu bungana na {pct}% by’amafaranga winjiza buri kwezi wanditse.',
  'Show repayment schedule': 'Erekana gahunda yo kwishyura',
  'Hide repayment schedule': 'Hisha gahunda yo kwishyura',
  'Month': 'Ukwezi',
  'Payment': 'Ubwishyu',
  'Principal': 'Igishoro',
  'Balance left': 'Ideni risigaye',
  'Total': 'Igiteranyo',
  'Estimate only, calculated at {rate}% a month on the amount still owed. Your actual rate, fees and repayment schedule will be set out in the Key Facts Statement before you sign.':
    'Ni igereranya gusa, ribarwa ku nyungu ya {rate}% buri kwezi ku mafaranga utarishyura. Inyungu nyayo, andi mafaranga yishyurwa na gahunda yo kwishyura bizagaragazwa mu Nyandiko y’Ingenzi ku Nguzanyo (Key Facts Statement) mbere y’uko usinya.',
};
