export const dynamic = "force-dynamic";
import { getSettings } from "../../lib/settings";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Report a wrong result, request a calculator, or ask about advertising on Numora.",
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
      <div style={{ maxWidth: 640 }}>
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
    </div>
  );
}
