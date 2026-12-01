export const dynamic = "force-dynamic";
import { getSettings } from "../../lib/settings";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Numora handles your information: calculations stay in your browser, what cookies exist, and what would happen if advertising is enabled in the future.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPage() {
  const s = await getSettings();
  return (
    <div className="wrap">
      <div className="crumbs">Home / Privacy Policy</div>
      <div className="page-head">
        <h1>Privacy Policy</h1>
        <p className="promise">Last updated: 1 December 2026</p>
      </div>
      <div className="prose">
        <p>
          This policy explains what information {s.siteName} (“we”, “the
          site”) collects, what it deliberately never collects, and the
          choices you have. The short version: the numbers you type into a
          calculator never leave your device, because the site is built so
          they cannot.
        </p>
        <h2>What you calculate stays with you</h2>
        <p>
          Every calculator on this site runs entirely in your web browser
          using code delivered with the page. Your inputs — income, weight,
          dates of birth, loan amounts, grades — are processed on your own
          device and are not transmitted to, stored on, or visible to our
          servers. There are no user accounts on {s.siteName}, and we do not
          ask for your name, email address or any other personal information
          to use the tools.
        </p>
        <h2>Information we do receive</h2>
        <ul>
          <li>
            <strong>Server logs.</strong> Like almost every website, our
            hosting provider records standard request logs (page requested,
            time, browser type, approximate location from IP address) for
            security and reliability. These are not combined with calculator
            inputs, which we never receive.
          </li>
          <li>
            <strong>Email you send us.</strong> If you contact us, we receive
            your email address and message so we can reply. We do not sell or
            share it.
          </li>
        </ul>
        <h2>Cookies</h2>
        <p>
          The public site sets no cookies of its own. Two exceptions exist:
        </p>
        <ul>
          <li>
            <strong>Advertising cookies.</strong> No advertising is
            currently enabled on {s.siteName}. If advertising is enabled in
            the future, Google AdSense may set cookies to serve and measure
            ads, including personalized ads where you have consented.
            Google&apos;s use of advertising cookies would enable it and its
            partners to serve ads based on your visits to this and other
            sites. You can opt out of personalized advertising at
            Google&apos;s Ads Settings (adssettings.google.com) and at
            aboutads.info. In the EEA, UK and Switzerland, ads would be
            served under Google&apos;s consent requirements.
          </li>
          <li>
            <strong>Admin session cookie.</strong> A single strictly-necessary
            cookie keeps the site&apos;s owner signed in to the private admin
            panel. It is never set for ordinary visitors.
          </li>
        </ul>
        <h2>Third parties</h2>
        <p>
          Beyond hosting and (when enabled) Google AdSense, the site loads no
          third-party trackers, social widgets or analytics beacons. Fonts
          are served with the site itself. If that ever changes, this policy
          will be updated before the change takes effect.
        </p>
        <h2>Children</h2>
        <p>
          The site is a general-audience reference tool. It does not knowingly
          collect information from anyone, including children — by design, it
          collects almost nothing from anyone.
        </p>
        <h2>Your rights &amp; contact</h2>
        <p>
          Numora is operated by Sajid Hussain, based in Pakistan. Depending
          on where you live, you may have rights to access, correct or
          delete personal data held about you. Because we hold essentially
          none beyond email you have sent us, most requests resolve to that
          correspondence — write to {s.contactEmail} and we will act on it.
          Changes to this policy will be posted on this page with a new
          “last updated” date.
        </p>
      </div>
    </div>
  );
}
