export const dynamic = "force-dynamic";
import { getSettings } from "../../lib/settings";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Report a wrong result, request a calculator, or ask a question about Numora.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <div className="wrap">
      <div className="crumbs">Home / Contact</div>
      <div className="page-head">
        <h1>Contact</h1>
        <p className="promise">
          The fastest way to improve this site is to tell us where it is
          wrong. Wrong results, missing calculators and broken pages all get
          read.
        </p>
      </div>
      <div className="contact-grid">
        <div>
          <div className="example-box" style={{ marginTop: 0 }}>
            <h3>Found a wrong answer?</h3>
            <p>
              Tell us the calculator, the exact numbers you entered, and the
              result you expected (with your source, if you have one). Every
              report is checked against the published formula — if we are
              wrong, we fix it and the worked example with it.
            </p>
            <p className="res">{settings.contactEmail}</p>
          </div>
          <ContactForm email={settings.contactEmail} />
        </div>
        <aside className="contact-card">
          <h2>Contact details</h2>
          <p>
            <b>Email</b>
            <br />
            <span className="res">{settings.contactEmail}</span>
          </p>
          <p>
            <b>Operated by</b>
            <br />
            Numora is operated by Sajid Hussain, based in Pakistan.
          </p>
          <p>
            <b>What gets read first</b>
            <br />
            Wrong-result reports with the calculator name, your inputs and
            the expected answer — those are checked against the published
            formula before anything else.
          </p>
          <p>
            <b>Requesting a calculator</b>
            <br />
            The most-asked-for tools get built first. One clear sentence
            about what you need to calculate is enough.
          </p>
        </aside>
      </div>
    </div>
  );
}
