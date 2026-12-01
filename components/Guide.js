// Renders a calculator's guide — the editorial layer under the instrument.
// Same skeleton for every calculator (intro → how to use → formula → worked
// example → common mistakes → FAQs), never the same words.
export default function Guide({ guide, calcName }) {
  return (
    <article className="guide">
      <h2>About this {calcName}</h2>
      {guide.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      <h2>How to use it</h2>
      <ul>
        {guide.howTo.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <h2>The formula</h2>
      <div className="formula-box">
        <span className="f">{guide.formula}</span>
        <p>{guide.formulaNote}</p>
      </div>

      <h2>Worked example</h2>
      <div className="example-box">
        <h3>{guide.example.title}</h3>
        <p>{guide.example.body}</p>
        <span className="res">{guide.example.result}</span>
      </div>

      <h2>Common mistakes</h2>
      <ul>
        {guide.mistakes.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>

      <h2>Frequently asked questions</h2>
      {guide.faqs.map((f, i) => (
        <div className="faq-item" key={i}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </article>
  );
}
