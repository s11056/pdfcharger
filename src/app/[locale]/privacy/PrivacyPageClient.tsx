'use client';

import { useTranslations } from 'next-intl';
import { Shield, Lock, Eye, Server, Trash2 } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { type Locale } from '@/lib/i18n/config';
import { siteConfig } from '@/config/site';

interface PrivacyPageClientProps {
  locale: Locale;
}

const h2 = 'text-2xl font-bold text-[hsl(var(--color-foreground))] mt-8 mb-4';
const para = 'text-[hsl(var(--color-muted-foreground))] mb-4';
const list = 'list-disc pl-6 space-y-2 text-[hsl(var(--color-muted-foreground))] mb-4';
const link = 'text-[hsl(var(--color-primary))] font-medium underline';

export default function PrivacyPageClient({ locale }: PrivacyPageClientProps) {
  const t = useTranslations();
  const brand = t('common.brand');

  const privacyHighlights = [
    {
      icon: Server,
      title: 'No Server Uploads',
      description: 'Your files are never uploaded to any server. All processing happens locally in your browser.',
    },
    {
      icon: Lock,
      title: 'Local Processing',
      description: 'PDF operations are performed using JavaScript and WebAssembly directly on your device.',
    },
    {
      icon: Trash2,
      title: 'Nothing Kept',
      description: 'File data is released when you close the tab. We have no copy to lose, leak or hand over.',
    },
    {
      icon: Eye,
      title: 'Clear About Ads',
      description: 'The site is funded by Google ads. Section 5 explains the cookies they use and how to opt out.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header locale={locale} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[hsl(var(--color-primary)/0.1)] via-[hsl(var(--color-background))] to-[hsl(var(--color-secondary)/0.1)] py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[hsl(var(--color-foreground))] mb-6">
                Privacy Policy
              </h1>
              <p className="text-lg text-[hsl(var(--color-muted-foreground))]">
                Your privacy is our top priority. {t('common.brand')} is designed from the ground up 
                to protect your data.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy Highlights */}
        <section className="py-12 bg-[hsl(var(--color-muted)/0.3)]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {privacyHighlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={index} className="p-6 text-center" hover>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
                      <Icon className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-[hsl(var(--color-foreground))] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[hsl(var(--color-muted-foreground))]">
                      {item.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Privacy Policy Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto prose prose-lg">
              <p className="text-sm text-[hsl(var(--color-muted-foreground))] mb-8">
                Last updated: 30 November 2026
              </p>

              <h2 className={h2}>1. Who we are</h2>
              <p className={para}>
                {brand} (&quot;we&quot;, &quot;us&quot;) runs the website at pdfcharger.com, a collection of free PDF
                tools. This policy explains what happens to your documents and what information is collected
                when you visit. Questions about it can be sent to{' '}
                <a className={link} href={siteConfig.links.email}>help@pdfcharger.com</a>.
              </p>

              <h2 className={h2}>2. Your documents</h2>
              <p className={para}>
                <strong>We never receive the files you work on.</strong> Every tool runs inside your browser:
                your file is read from your device, processed by code running in the page, and the result is
                saved back to your device. Your documents are not uploaded to our servers or to anyone else&apos;s.
              </p>
              <ul className={list}>
                <li>We cannot see, store or recover your documents, so we cannot get them back for you either.</li>
                <li>File data lives in your browser&apos;s memory while you work and is released when you close the tab.</li>
                <li>
                  You can check this yourself: open your browser&apos;s developer tools, watch the Network tab while a
                  tool runs, and you will see no upload. The source code is also{' '}
                  <a className={link} href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">public on GitHub</a>.
                </li>
              </ul>
              <p className={para}>
                Some tools need extra components the first time you use them, such as the Office conversion
                engine, OCR language data or fonts. Your browser downloads these from our site or from public
                content delivery networks. Those requests contain the name of the component, never your document.
              </p>
              <p className={para}>
                One exception is something you choose yourself: the Digital Signature tool can connect to a
                remote signing server that <em>you</em> enter. If you use that option, the data needed for signing
                is sent to that server, under its own terms.
              </p>

              <h2 className={h2}>3. Information stored on your device</h2>
              <p className={para}>
                To make the tools more convenient, {brand} saves a few things in your browser&apos;s local storage
                and IndexedDB. They stay on your device and are never sent to us:
              </p>
              <ul className={list}>
                <li>your language and light/dark theme preference;</li>
                <li>favourite tools and recently used tools;</li>
                <li>signatures you choose to save in the Sign PDF signature library;</li>
                <li>saved workflows and work-in-progress projects in PDF Studio.</li>
              </ul>
              <p className={para}>
                You can remove all of this at any time by clearing this site&apos;s data in your browser settings.
              </p>

              <h2 className={h2}>4. Website hosting and server logs</h2>
              <p className={para}>
                The site is served through Cloudflare. Like any web host, Cloudflare processes technical
                information needed to deliver pages and protect the site from abuse, such as your IP address,
                browser type and the pages requested. We use this only in aggregate (for example, to see which
                pages are visited) and do not combine it with any other information about you.
              </p>

              <h2 className={h2}>5. Advertising and cookies</h2>
              <p className={para}>
                {brand} is free because it shows advertising. We use <strong>Google AdSense</strong> to display ads.
                Google and its partners act as third-party vendors and use cookies and similar technologies to
                serve ads based on your previous visits to this and other websites.
              </p>
              <ul className={list}>
                <li>
                  Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on
                  your visits to this site and/or other sites on the internet.
                </li>
                <li>
                  You can opt out of personalised advertising in{' '}
                  <a className={link} href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>,
                  or opt out of some third-party vendors&apos; cookies at{' '}
                  <a className={link} href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.
                </li>
                <li>
                  Read how Google uses information from sites that use its services at{' '}
                  <a className={link} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/partner-sites</a>.
                </li>
                <li>
                  Visitors in the European Economic Area, the UK and Switzerland are asked for consent through a
                  consent message before personalised ads or advertising cookies are used.
                </li>
              </ul>
              <p className={para}>
                Advertisers never have access to the documents you process, because those documents never leave
                your device.
              </p>

              <h2 className={h2}>6. Your choices and rights</h2>
              <p className={para}>
                We don&apos;t ask you to create an account and we don&apos;t hold a profile about you. You can block or
                delete cookies in your browser, clear this site&apos;s stored data, and opt out of personalised ads as
                described above. Depending on where you live (for example under the GDPR or the CCPA) you may have
                rights to access or delete personal data; for data held by Google in connection with ads,
                Google&apos;s own privacy tools are the place to exercise them. For anything else, email us.
              </p>

              <h2 className={h2}>7. Emails you send us</h2>
              <p className={para}>
                If you contact us, we receive your email address and message and use them only to reply. We keep
                the correspondence only as long as needed to deal with your question and don&apos;t add you to any
                mailing list. Please don&apos;t send confidential documents by email.
              </p>

              <h2 className={h2}>8. Children</h2>
              <p className={para}>
                {brand} is a general-audience tool and is not directed at children under 13. We do not knowingly
                collect personal information from children.
              </p>

              <h2 className={h2}>9. Changes to this policy</h2>
              <p className={para}>
                If we change how the site handles information, we will update this page and the date at the top.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy Badge */}
        <section className="py-12 bg-[hsl(var(--color-muted)/0.3)]">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="inline-flex items-center gap-3 px-6 py-4 bg-green-50 border border-green-200 rounded-lg">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="text-left">
                  <p className="font-semibold text-green-800">
                    {t('common.footer.privacyBadge')}
                  </p>
                  <p className="text-sm text-green-600">
                    Your documents are processed securely in your browser
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
