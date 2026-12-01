export const dynamic = "force-dynamic";
import { getSettings } from "../../lib/settings";

export const metadata = {
  title: "Terms of Use",
  description:
    "The terms for using Numora: free calculators provided as estimates, accuracy limits, and acceptable use.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const s = await getSettings();
  return (
    <div className="wrap">
      <div className="crumbs">Home / Terms of Use</div>
      <div className="page-head">
        <h1>Terms of Use</h1>
        <p className="promise">Last updated: 1 December 2026</p>
      </div>
      <div className="prose">
        <p>
          By using {s.siteName} you agree to these terms. If you do not agree,
          please do not use the site.
        </p>
        <h2>The service</h2>
        <p>
          {s.siteName} provides free online calculators and explanatory guides
          for general information and education. We may add, change or remove
          calculators at any time, and we may revise the formulas and content
          when we find better sources or errors to correct.
        </p>
        <h2>Results are estimates — not advice</h2>
        <p>
          Every result is an estimate produced by a published formula under
          simplifying assumptions, several of which are stated on the page
          itself. Results are not financial advice, medical advice or
          diagnosis, tax advice, or an official academic record, and they are
          not a substitute for a qualified professional who can consider your
          full circumstances. Lenders&apos; actual figures, your body, and
          your institution&apos;s grading rules will differ in ways a general
          calculator cannot model. Do not enter into a contract, begin a
          diet, or plan an appeal solely on the basis of a result here.
        </p>
        <h2>Accuracy</h2>
        <p>
          We test the calculation engine against independently known values
          and publish each formula so errors can be identified. Even so, we
          do not warrant that any result is error-free or fit for a particular
          purpose, and we are not liable for decisions made in reliance on
          the site, to the fullest extent permitted by law. If you find an
          error, please report it via the contact page — corrections are a
          feature of this site, not an embarrassment.
        </p>
        <h2>Acceptable use</h2>
        <ul>
          <li>Use the site for personal, educational or internal business calculations.</li>
          <li>Do not attempt to disrupt the site, probe its admin panel, or misrepresent its content as your own professional advice.</li>
          <li>
            Linking to any page is welcome. Republishing guide text wholesale
            is not; short quotations with a link are fine.
          </li>
        </ul>
        <h2>Intellectual property</h2>
        <p>
          The site&apos;s text, design and code are the property of{" "}
          {s.siteName} or its licensors, except for the mathematical formulas
          themselves, which belong to everyone. Calculator results generated
          from your inputs are yours to use as you wish.
        </p>
        <h2>Advertising</h2>
        <p>
          No advertising is currently displayed on the site. If advertising
          is enabled in the future (including Google AdSense), advertisements
          will be the responsibility of the advertiser; their presence will
          not be an endorsement.
        </p>
        <h2>Changes &amp; contact</h2>
        <p>
          Numora is operated by Sajid Hussain, based in Pakistan. We may
          update these terms; the current version will always be on this
          page with its date. Questions about these terms can be sent to{" "}
          {s.contactEmail}.
        </p>
      </div>
    </div>
  );
}
