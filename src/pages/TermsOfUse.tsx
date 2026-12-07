import { Contact, LegalPage, List, P, type LegalSection } from './LegalPage';

/**
 * Terms of Use for www.sibontafinance.com.
 * DRAFT: SIBONTA should have it reviewed by a lawyer before relying on it.
 */
const SECTIONS: LegalSection[] = [
  {
    id: 'about',
    title: 'About these terms',
    body: (
      <>
        <P>
          These terms apply to your use of www.sibontafinance.com (the “website”), operated by SIBONTA Finance Ltd
          (“SIBONTA”, “we”, “us”). By using the website, you agree to these terms. If you do not agree, please do not
          use the website.
        </P>
        <Contact />
      </>
    ),
  },
  {
    id: 'information-only',
    title: 'Information on the website',
    body: (
      <>
        <P>
          The website gives general information about our loans and services. It is not financial, legal or tax
          advice for your particular situation. Please speak to one of our advisers before making a financial decision.
        </P>
        <P>
          We try to keep the information accurate and up to date, but products, conditions and requirements may change.
          The terms that apply to you are those in the documents we give you directly, as explained below.
        </P>
      </>
    ),
  },
  {
    id: 'applications',
    title: 'Loan applications and enquiries',
    body: (
      <>
        <List
          items={[
            'Submitting an application or enquiry through the website is a request for us to consider it. It is not an offer of credit, and it does not create a loan agreement or oblige us to lend.',
            'All credit is subject to an assessment of your ability to repay and to applicable lending requirements. We may approve, decline or offer different terms.',
            'The amount, interest, fees, penalties, repayment schedule and any security will be set out in the Key Facts Statement, loan offer and/or loan agreement we give you before you accept a loan. Those documents, not the website, set the terms of any loan.',
            'You must give true, accurate and complete information. False or misleading information may lead to your application being declined or to other action permitted by law.',
            'Only submit information about another person, such as a guarantor, if you are entitled to do so and they are aware of it.',
          ]}
        />
        <P>How we handle the information you send is explained in our <a href="/privacy">Privacy Policy</a>.</P>
      </>
    ),
  },
  {
    id: 'using-the-website',
    title: 'Using the website properly',
    body: (
      <>
        <P>When using the website, you agree not to:</P>
        <List
          items={[
            'submit applications or enquiries in someone else’s name, or with information you know to be false;',
            'send automated or bulk submissions, or try to disrupt the website or its forms;',
            'try to gain unauthorised access to the website, its systems or other people’s information;',
            'use the website for any unlawful purpose.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'content',
    title: 'Our content',
    body: (
      <P>
        The website’s text, logo, design and images belong to SIBONTA Finance Ltd or are used with permission. You may
        view and share pages for personal, non-commercial use, but you may not copy, change or reuse our content or
        brand for other purposes without our written permission.
      </P>
    ),
  },
  {
    id: 'links',
    title: 'Links to other services',
    body: (
      <P>
        The website links to services run by others, such as WhatsApp, Google Maps and social media. We are not
        responsible for their content or how they handle your information; their own terms and policies apply.
      </P>
    ),
  },
  {
    id: 'availability',
    title: 'Availability and liability',
    body: (
      <>
        <P>
          We aim to keep the website available and working correctly, but we cannot promise it will always be
          available or free from errors. If a form does not send, please contact us by phone, WhatsApp or email.
        </P>
        <P>
          As far as the law allows, we are not responsible for loss caused by relying on general information on the
          website, by the website being unavailable, or by events outside our reasonable control. Nothing in these
          terms limits any rights you have under Rwandan law, including consumer protection law.
        </P>
      </>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: (
      <P>
        These terms are governed by the laws of the Republic of Rwanda. Any dispute will be handled by the competent
        courts of Rwanda. We encourage you to contact us first, so we can try to resolve any concern directly.
      </P>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <P>
        We may update these terms from time to time. The latest version is always on this page, with its date at the
        top. Continuing to use the website after a change means you accept the updated terms.
      </P>
    ),
  },
];

export function TermsOfUse() {
  return (
    <LegalPage
      title="Terms of Use"
      documentTitle="Terms of Use | SIBONTA Finance Ltd"
      lastUpdated="7 December 2026"
      summary={
        <>
          <p>
            The website gives general information. Sending an application is a request, not a loan offer: the terms of
            any loan are set out in the Key Facts Statement and loan agreement we give you before you accept.
          </p>
          <p>Please give true information and use the website fairly.</p>
        </>
      }
      sections={SECTIONS}
    />
  );
}
