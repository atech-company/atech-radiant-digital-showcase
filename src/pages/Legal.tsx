import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import ContentPageHero from '@/components/ContentPageHero';
import { Link } from 'react-router-dom';

type LegalDocument = 'privacy' | 'terms' | 'cookies';

const documents: Record<LegalDocument, { title: string; description: string; sections: Array<{ heading: string; paragraphs: string[] }> }> = {
  privacy: {
    title: 'Privacy Policy',
    description: 'How A TECH handles information submitted through this website and customer workspace.',
    sections: [
      { heading: 'Information we collect', paragraphs: ['We collect information you choose to provide, such as your name, email address, phone number, company, project details, account profile, saved projects, and feedback. Our hosting and security providers may also process basic technical information such as IP address, browser type, and request logs.'] },
      { heading: 'How we use information', paragraphs: ['We use this information to respond to inquiries, provide and secure the customer workspace, deliver requested services, maintain our records, prevent abuse, and improve the website. We do not sell personal information.'] },
      { heading: 'Service providers and transfers', paragraphs: ['Information may be processed by providers that help us operate hosting, email, security, and communication services. We limit access to what is needed for those services and apply appropriate safeguards when information is processed outside your country.'] },
      { heading: 'Retention and security', paragraphs: ['We retain information only for as long as it is needed for the purpose collected, contractual or legal obligations, and reasonable business records. We use access controls, encrypted connections, server-side password hashing, expiring access tokens, and monitoring to reduce risk, but no online service can guarantee absolute security.'] },
      { heading: 'Your choices', paragraphs: ['You may ask to access, correct, or delete personal information associated with you, subject to applicable legal and contractual requirements. You can also choose not to submit optional information.'] },
    ],
  },
  terms: {
    title: 'Website Terms',
    description: 'The terms that apply when you browse this website or use the A TECH customer workspace.',
    sections: [
      { heading: 'Using this website', paragraphs: ['You may use this website for lawful business and informational purposes. You must not attempt to disrupt the service, gain unauthorized access, introduce malicious code, scrape protected information, or misuse another person’s account.'] },
      { heading: 'Accounts', paragraphs: ['You are responsible for the accuracy of your account information and for protecting access to your email and devices. Please notify A TECH promptly if you believe your account has been compromised.'] },
      { heading: 'Project information', paragraphs: ['Portfolio material is provided to explain the type of work A TECH delivers. Client names, trademarks, and third-party content remain the property of their respective owners. Availability and behavior of linked live projects can change independently of this website.'] },
      { heading: 'No project agreement through browsing', paragraphs: ['Website content is general information and does not create a project agreement, warranty, or fixed quotation. Services, deliverables, timing, fees, ownership, and support are defined in the written proposal or agreement for each engagement.'] },
      { heading: 'Availability and liability', paragraphs: ['We work to keep the website accurate and available, but may update or suspend parts of it. To the extent permitted by law, A TECH is not responsible for indirect loss caused by reliance on general website content or third-party links.'] },
    ],
  },
  cookies: {
    title: 'Cookie Notice',
    description: 'A plain-language explanation of browser storage used by this website.',
    sections: [
      { heading: 'Essential storage', paragraphs: ['The website uses essential browser storage to maintain customer sign-in during the current browser session and remember limited interface preferences. This storage is required for requested functionality and is not used for advertising.'] },
      { heading: 'Third-party services', paragraphs: ['Opening WhatsApp, social sign-in, live project websites, or other external services takes you to a third party with its own privacy and cookie practices. A live project preview is loaded only after you choose to interact with it.'] },
      { heading: 'Analytics', paragraphs: ['This version of the website does not set advertising cookies. If optional analytics that require consent are introduced, this notice and the consent controls should be updated before they are enabled.'] },
      { heading: 'Your controls', paragraphs: ['You can clear website data through your browser settings. Clearing session storage signs you out of the customer workspace. Blocking essential storage may prevent account features from working.'] },
    ],
  },
};

const Legal = ({ document }: { document: LegalDocument }) => {
  const content = documents[document];
  return <div className="min-h-screen">
    <SeoHead title={content.title} description={content.description} path={`/${document}`} />
    <Navigation />
    <main>
      <ContentPageHero eyebrow="A TECH policies" title={content.title} highlight="in clear language." description={content.description} />
      <section className="section-rule py-20 md:py-28">
        <div className="site-container grid gap-12 lg:grid-cols-[0.3fr_0.7fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">Effective upon publication</p>
            <p className="mt-4 leading-7 text-muted-foreground">Questions about these policies can be sent to <a className="text-foreground hover:text-primary" href="mailto:support@atechleb.com">support@atechleb.com</a>.</p>
            <div className="mt-7 flex flex-col items-start gap-3 text-sm">
              {(['privacy', 'terms', 'cookies'] as const).filter((item) => item !== document).map((item) => <Link key={item} to={`/${item}`} className="text-muted-foreground hover:text-foreground">{documents[item].title}</Link>)}
            </div>
          </aside>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {content.sections.map((section) => <section key={section.heading} className="py-8 md:py-10"><h2 className="text-2xl font-semibold">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-lg leading-8 text-muted-foreground">{paragraph}</p>)}</section>)}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>;
};

export default Legal;
