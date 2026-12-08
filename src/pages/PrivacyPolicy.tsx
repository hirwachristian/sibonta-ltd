import { Contact, LegalPage, List, P, type LegalSection } from './LegalPage';

/**
 * Privacy Policy. Written for Rwanda's Law No. 058/2021 of 13/10/2021 relating to the protection
 * of personal data and privacy, and describing what this website actually does with data.
 *
 * DRAFT: SIBONTA should have it reviewed by a lawyer / compliance adviser before relying on it.
 * If the website starts collecting new information or uses a new service, update this page.
 */
const SECTIONS: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <P>
          SIBONTA Finance Ltd (“SIBONTA”, “we”, “us”) is a financial services company in Kigali, Rwanda. We are the
          data controller for the personal information collected through www.sibontafinance.com and our application
          forms. This policy explains what we collect, why, who we share it with and the rights you have under Law No.
          058/2021 of 13/10/2021 relating to the protection of personal data and privacy.
        </P>
        <Contact />
      </>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'Information we collect',
    body: (
      <>
        <P><strong>When you apply for a loan</strong>, we collect the information you enter in the application form, which may include:</P>
        <List
          items={[
            'Identity details: full name, National ID or passport number, date of birth, gender, nationality and marital status.',
            'Contact details: mobile number, alternative number, email address and home address (district, sector, cell and village).',
            'Employment and income: employer or business name, occupation, income, household expenses and, for business loans, business details such as sales and costs.',
            'Loan details: the amount, purpose and repayment period you request, existing loans and how you plan to repay.',
            'Guarantor and collateral details, if you provide them. Please tell your guarantor that you are sharing their details with us.',
            'Your declaration and the name you type as your electronic signature.',
          ]}
        />
        <P><strong>When you send an enquiry</strong> through the contact form, we collect your name, email address, phone number, customer group, the service you are interested in and your message.</P>
        <P><strong>When you request IT Solutions</strong> (websites, apps, hosting, email, software or IT support), we collect your name, business name, phone number, email address, the services you choose, your timeline, budget range and project details.</P>
        <P><strong>When you visit the website</strong>, we collect anonymous visit statistics (see “Cookies and visit statistics” below). We do not ask you to create an account.</P>
      </>
    ),
  },
  {
    id: 'why-we-use-it',
    title: 'Why we use your information',
    body: (
      <>
        <P>We use your information only for the following purposes:</P>
        <List
          items={[
            'To assess your loan application, including your identity and your ability to repay.',
            'To contact you about your application, enquiry or IT request, by phone, SMS, WhatsApp or email as you prefer.',
            'To prepare quotes for, deliver and support the IT services you request.',
            'To prepare and manage a loan, its repayments and, where necessary, recovery of amounts owed.',
            'To meet our legal and regulatory obligations, including record keeping, audit and the prevention of fraud.',
            'To understand, in anonymous form, how the website is used so that we can improve it.',
          ]}
        />
        <P>
          We process your information because you ask us to consider your application or enquiry, because we need it
          to enter into and manage an agreement with you, because the law requires it, and on the basis of the consent
          you give in the application declaration. You may withdraw consent at any time by contacting us; this does not
          affect processing already carried out, or processing we must continue for legal reasons.
        </P>
        <P>We do not sell your personal information and we do not use it for advertising.</P>
      </>
    ),
  },
  {
    id: 'who-we-share-with',
    title: 'Who we share it with',
    body: (
      <>
        <P>We share your information only where needed for the purposes above:</P>
        <List
          items={[
            'Authorised credit reference bureaus, financial institutions, your employer, business references and proposed guarantors, to verify your information and assess credit, as described in the application declaration.',
            'Competent authorities and regulators, when the law requires it.',
            'Our professional advisers, such as auditors and lawyers, who must keep it confidential.',
            'Service providers that run our website and email on our behalf (listed below). They may only use the information to provide their service to us.',
          ]}
        />
        <P><strong>Service providers used by this website:</strong></P>
        <List
          items={[
            <><strong>Vercel Inc.</strong> hosts the website and processes the forms when you press Submit.</>,
            <><strong>Brevo (Sendinblue SAS)</strong> delivers the application and enquiry emails, including the confirmation sent to you.</>,
            <><strong>Google</strong> provides the email inbox where we receive applications, and the fonts used on the website.</>,
            <><strong>Cloudflare (Turnstile)</strong> checks that forms are sent by a person and not by an automated program. It looks at technical signals from your browser, not the content of your application.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'outside-rwanda',
    title: 'Storage outside Rwanda',
    body: (
      <>
        <P>
          Some of the service providers above store or process information on servers outside Rwanda, for example in
          the European Union or the United States. Where this happens, we take steps so that your information remains
          protected, in accordance with the requirements of Rwandan data protection law, including the conditions set
          for the transfer and storage of personal data outside Rwanda.
        </P>
      </>
    ),
  },
  {
    id: 'how-long',
    title: 'How long we keep it',
    body: (
      <P>
        We keep your information only as long as needed for the purpose it was collected for and for as long as the
        law requires us to keep financial records. If your application does not proceed, we keep it only as long as
        needed to respond to you, handle any follow-up and meet our legal obligations. After that, we delete it or
        make it anonymous.
      </P>
    ),
  },
  {
    id: 'security',
    title: 'How we protect it',
    body: (
      <>
        <P>We take appropriate technical and organisational measures to protect your information, including:</P>
        <List
          items={[
            'The website uses an encrypted connection (HTTPS), so the forms are sent securely.',
            'Application details are not stored in a public database on the website; they are sent by email to our company inbox, and we limit access to staff who need it.',
            'Each application is marked confidential, and staff are required to handle it according to data protection rules.',
          ]}
        />
        <P>
          While you fill in a loan application, your answers are kept in your own browser tab so that a refresh does
          not lose them. They are removed when you submit the form or close the tab. On a shared computer, please
          close the tab when you have finished.
        </P>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and visit statistics',
    body: (
      <>
        <P>
          We use Vercel Web Analytics to count visits and see, in anonymous form, which pages are viewed, the type of
          device and browser, the country or city a visit comes from and the website that referred it. It does not use
          cookies and does not identify you personally.
        </P>
        <P>We do not use advertising or tracking cookies.</P>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <P>Under Rwandan data protection law, you have the right to:</P>
        <List
          items={[
            'be informed about how your information is used (this policy);',
            'ask for a copy of the personal information we hold about you;',
            'ask us to correct information that is wrong or incomplete;',
            'ask us to delete your information, where we are not required to keep it;',
            'object to, or ask us to restrict, certain uses of your information;',
            'ask for your information in a format you can take to another provider, where applicable;',
            'not be subject to a decision based only on automated processing that significantly affects you;',
            'withdraw your consent at any time.',
          ]}
        />
        <P>
          To use any of these rights, contact us using the details in section 1. We may need to confirm your identity
          first. If you are not satisfied with our response, you may complain to the National Cyber Security Authority
          (NCSA), which supervises data protection in Rwanda.
        </P>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Age limit',
    body: <P>Our loan products are for people aged 18 and over. We do not knowingly collect information from children.</P>,
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <P>
        We may update this policy, for example when the law changes or when we change how the website works. The
        latest version is always on this page, with its date at the top.
      </P>
    ),
  },
];

export function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      documentTitle="Privacy Policy | SIBONTA Finance Ltd"
      lastUpdated="7 December 2026"
      summary={
        <>
          <p>
            We use the information you give us only to answer your enquiry, assess and manage your loan, and meet our
            legal obligations. We never sell it.
          </p>
          <p>You can ask to see, correct or delete your information at any time.</p>
        </>
      }
      sections={SECTIONS}
    />
  );
}
