// ── Numora standalone guides ───────────────────────────────────────────────
// Long-form editorial pieces — the articles half of "tools + content".
// Each guide links the calculators that put its advice into practice.
// Shape: intro (paragraph), sections [{ heading, paragraphs, bullets? }],
// plus a closing section. Tests require real substance (700+ words).

export const GUIDES = [
  {
    slug: "how-compound-interest-works",
    title: "How Compound Interest Actually Works — and Why Starting Early Beats Saving More",
    description:
      "Compound interest explained with real numbers: the formula, the Rule of 72, why the first decade matters most, and the three mistakes that quietly cost savers a fortune.",
    category: "Money",
    readingTime: "6 min read",
    relatedCalcs: ["compound-interest-calculator", "savings-goal-calculator"],
    intro:
      "Compound interest has a public-relations problem: it sounds like a banking technicality, when it is actually the most powerful force most people will ever have working for — or against — them. It is the reason a modest saver who starts at 25 can retire ahead of a bigger saver who starts at 40, and the reason a credit-card balance seems to grow on its own. This guide explains the mechanism with real numbers, so you can recognize it in your own accounts.",
    sections: [
      {
        heading: "The one idea: interest on interest",
        paragraphs: [
          "Simple interest pays a percentage of your original deposit, forever. Put $1,000 away at 5% simple interest and you earn $50 every year, like rent on the same room. Compound interest pays a percentage of everything in the account — the deposit plus all the interest it has already earned. The room keeps getting bigger, so the rent keeps rising.",
          "In year one the two are identical: $50. By year ten, the compounded account earns about $78 a year and climbing; by year thirty it earns over $200 a year without you adding a cent. The balance after 30 years: $2,500 with simple interest, about $4,322 with compound. Nothing changed except that the interest was allowed to start earning its own interest.",
        ],
      },
      {
        heading: "The formula, translated",
        paragraphs: [
          "Future value = principal × (1 + rate)ⁿ. The exponent n — the number of compounding periods — is the whole story. Because the rate sits inside a power, time does not add growth; it multiplies it. Doubling the rate helps, but doubling the time helps far more, which is why every honest piece of savings advice eventually becomes: start now, with whatever you have. One timing detail matters when you check figures: deposits are conventionally treated as arriving at the end of each period, so a deposit earns no interest in the period it is made.",
          "Compounding frequency matters at the margins. Interest compounded monthly beats the same rate compounded yearly, because each month's interest starts working sooner. On $10,000 at 5% over ten years, monthly compounding yields about $16,470 against $16,289 for yearly — a real difference, but small next to the difference made by the ten years themselves.",
        ],
        bullets: [
          "Rate is the speed. Time is the distance. Distance wins.",
          "Monthly compounding beats yearly compounding at the same headline rate.",
          "Regular deposits plus compounding is the combination behind every pension and index fund.",
        ],
      },
      {
        heading: "The Rule of 72 — and its limits",
        paragraphs: [
          "To estimate how long money takes to double, divide 72 by the yearly rate. At 4%, about 18 years. At 6%, about 12. At 9%, about 8. It is a shortcut with a margin of error of a few percent — good enough to compare options at a glance, and to feel the difference between a 2% savings account (36 years to double) and a 7% investment (about 10).",
          "The same rule runs in reverse against you. Prices doubling is inflation: at 3% inflation, money sitting in cash loses half its buying power in about 24 years. A balance can grow on paper while shrinking in life, which is why 'safe' cash under the mattress is one of the riskiest long-term strategies there is.",
        ],
      },
      {
        heading: "Why starting early beats saving more",
        paragraphs: [
          "Consider two savers. The assumption, stated plainly: a nominal 7% annual rate compounded monthly (7% ÷ 12 each month), with every deposit made at the end of the month. Aisha invests $400 a month from age 25 to 35 — ten years, $48,000 contributed — then stops entirely. Bilal invests the same $400 a month from 35 to 65 — thirty years, $144,000 contributed. At 65, Aisha's account is worth roughly $525,000. Bilal's, despite triple the contributions, is roughly $487,000. Her first decade did what his three decades could not: it gave compounding time to work on money that then kept growing for thirty more years untouched.",
          "This is not an argument to stop saving at 35. It is an argument that the most valuable deposit is the next one, made now, at whatever size you can manage — and that 'I will start when I earn more' is the most expensive sentence in personal finance.",
        ],
      },
      {
        heading: "The three mistakes that cost the most",
        paragraphs: [
          "First, waiting for a bigger salary. The example above is the receipt: a late start cannot be repaired with larger deposits, because the missing ingredient is years, not money. Second, interrupting the compounding. Every withdrawal resets part of the clock — the money taken out stops earning, and so does all the interest it would have earned. Third, letting compound interest work against you. Credit cards and payday loans compound too, at 20%+ — a $3,000 card balance at 24% with only minimum payments can take over a decade to clear and cost more in interest than the original spending.",
          "The practical sequence most advisers converge on: keep a small emergency buffer so life cannot force you to raid investments, clear any debt compounding faster than your savings grow, then automate a monthly deposit you do not have to think about. Boring, mechanical, and — given twenty years — close to unstoppable.",
        ],
      },
    ],
  },
  {
    slug: "bmi-explained-honestly",
    title: "BMI, Explained Honestly: What It Measures, Where It Misleads, and What to Use Alongside It",
    description:
      "Body Mass Index is the world's most-used health screening number — and one of the most misunderstood. Where it came from, why athletes 'fail' it, and the measurements that complete the picture.",
    category: "Health",
    readingTime: "6 min read",
    relatedCalcs: ["bmi-calculator", "body-fat-calculator", "calorie-calculator"],
    intro:
      "Body Mass Index is probably the most calculated health number on earth — and the most argued about. Doctors use it, insurers price with it, and yet a professional rugby player can be classified 'obese' by it while carrying very little fat. Both things are true, because BMI was never designed to do what most people ask of it. This guide explains what the number actually is, where it earns its keep, and what to measure alongside it for a picture you can act on.",
    sections: [
      {
        heading: "A 19th-century statistic, not a diagnosis",
        paragraphs: [
          "The formula — weight in kilograms divided by height in meters squared — comes from the Belgian statistician Adolphe Quetelet, who in the 1830s was studying the 'average man' across populations, not assessing individual patients. The index was revived in the 1970s when researcher Ancel Keys compared it against more direct fat measurements and found it the best simple proxy available. The World Health Organization later fixed the familiar bands: under 18.5 underweight, 18.5–24.9 healthy, 25–29.9 overweight, 30+ obese.",
          "Notice what the formula cannot see: it has one input for everything your weight consists of — muscle, bone, water, organs and fat all count the same. That blindness is a deliberate trade. BMI asks for two measurements anyone can take in a minute, and in exchange it accepts being wrong about individuals in predictable ways.",
        ],
      },
      {
        heading: "Where BMI misleads — and in which direction",
        paragraphs: [
          "Muscle is denser than fat, so people who carry a lot of it — athletes, manual workers, anyone who trains seriously — score higher than their fat level warrants. A lean bodybuilder at BMI 31 is not carrying the health risk the 'obese' label implies. The error runs the other way too, and more quietly: older adults and sedentary people can sit comfortably inside the 'healthy' band while carrying high fat and low muscle — a combination researchers call normal-weight obesity, and it carries real risk the number hides.",
          "BMI also says nothing about where fat is stored, and location matters. Fat carried around the abdomen (visceral fat, wrapped around organs) is strongly linked to diabetes and heart disease; fat on the hips and thighs is comparatively benign. Two people with identical BMIs and different silhouettes do not have identical health profiles.",
        ],
        bullets: [
          "High muscle → BMI overstates fatness.",
          "Low muscle, especially in older adults → BMI can understate risk.",
          "Waist size carries information BMI never sees — a waist over half your height is a flag worth discussing with a doctor.",
        ],
      },
      {
        heading: "What to measure alongside it",
        paragraphs: [
          "The cheapest upgrade is a tape measure. Waist circumference and the waist-to-height ratio (keep your waist under half your height) capture the abdominal-fat signal BMI misses, and they take thirty seconds. A body-fat estimate — from the Navy tape method on this site, smart scales, or calipers — separates fat from lean mass directly, answering the question BMI only gestures at. None of these is perfect either; each has a few points of error. Used together, their errors point in different directions, and the truth tends to be where they agree.",
          "For anything beyond screening, the numbers that matter most come from a professional: blood pressure, blood glucose or HbA1c, cholesterol, and a conversation about sleep, activity and family history. BMI's proper job is to start that conversation, not to conclude it.",
        ],
      },
      {
        heading: "So should you care about your BMI at all?",
        paragraphs: [
          "Yes — as a trend and a trigger, not a verdict. Across large populations, higher BMI genuinely tracks higher rates of diabetes, heart disease and joint problems; the statistic works at the scale it was built for. For an individual, the useful questions are: Which band am I in? Which direction am I moving over months and years? And do my other measurements tell the same story? A BMI drifting up alongside a growing waist deserves action; a BMI of 26 on a strong, active body with a trim waist mostly deserves a shrug.",
          "If your number concerns you, the levers are unglamorous and effective: a modest calorie deficit you can sustain, protein and resistance training to protect muscle while fat comes off, sleep, and time. Run your figures through the calculators linked below, set a target inside the healthy band or a few points of body fat, and measure monthly rather than daily. The number is a compass. Walk steadily and it will move.",
        ],
      },
    ],
  },
  {
    slug: "how-gpa-is-calculated-and-how-to-raise-it",
    title: "How GPA Is Really Calculated — and the Highest-Leverage Ways to Raise It",
    description:
      "GPA is a weighted average hiding in plain sight. How credit hours quietly decide everything, why one F costs more than three As can repay, and the strategies that actually move the number.",
    category: "Study & Numbers",
    readingTime: "6 min read",
    relatedCalcs: ["gpa-calculator", "weighted-grade-calculator", "final-grade-calculator"],
    intro:
      "Most students can state their GPA to two decimal places and almost none can explain how it is built. That gap costs them: they spend effort where it barely moves the number and neglect the courses where a single grade is worth four of another. GPA is not an average of grades. It is a weighted average in which credit hours do the weighting — and once you see the machinery, the strategy for raising it becomes obvious.",
    sections: [
      {
        heading: "The machinery: quality points and credit hours",
        paragraphs: [
          "Every letter grade converts to points on the 4.0 scale: A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0, with pluses and minuses adjusting by roughly a third of a point. Multiply each course's points by its credit hours and you get its quality points. GPA is total quality points divided by total credit hours. That division is the entire system.",
          "Run the consequence: an A in a 1-credit seminar adds 4 quality points; a C in a 4-credit course adds 8 points but across 4 hours — an average contribution of 2.0 dragging four times as much weight. The 4-credit C moves your GPA roughly four times more than the seminar A can offset. Students who 'protect the big courses' are not being superstitious; they are doing arithmetic.",
        ],
      },
      {
        heading: "Why one F is so expensive",
        paragraphs: [
          "An F contributes zero points but keeps all its credit hours in the denominator. A failed 3-credit course inside a 30-credit year does not just fail to help; it caps that year's GPA at 3.6 even if every other grade is an A — and the dent persists, diluted but visible, in the cumulative figure for the rest of the degree. This is why withdrawal deadlines matter: at many schools a W leaves no GPA trace, while riding a hopeless course to an F is a multi-year tax.",
          "The mirror image is retaking. Where a school replaces the grade of a retaken course (many do, policies vary), turning an F into a B in a 3-credit course is worth 9 quality points — the single largest GPA transaction available to most students, larger than any plausible improvement spread across new courses.",
        ],
        bullets: [
          "Protect high-credit courses first — grades there count 3–4× as much.",
          "Know your withdrawal deadline before you need it; a W is usually free, an F is not.",
          "If your school replaces retake grades, an old F is the highest-value target on your transcript.",
        ],
      },
      {
        heading: "The math of recovery — and its limits",
        paragraphs: [
          "Recovery is real but decelerating. Suppose 60 credits sit at 2.5. Thirty new credits of straight As lift the cumulative figure to 3.0; another thirty, to 3.25. The same effort buys less each year because the denominator grows — which is why advisers push hardest in the first two years, and why a bad first semester is a warning rather than a life sentence. Committees and employers know this arithmetic too; a transcript that climbs from 2.5 to 3.4 tells a story of a person who figured something out.",
          "It is equally worth knowing what GPA cannot do. Beyond rough thresholds — often around 3.0 for screening, higher for competitive programs — additional decimals buy little compared with projects, experience, references and interview performance. The goal is a GPA that opens the doors you actually want, maintained at a cost that leaves time to build the rest of the case.",
        ],
      },
      {
        heading: "A practical semester playbook",
        paragraphs: [
          "Start from the syllabus, not the lectures. In the first week, record every course's credits and every assessment's weight — the weighted-grade calculator exists for exactly this. Convert each course into its GPA stakes (credits × possible points) and allocate study time in proportion to stakes times risk, not to how much you like the subject. Mid-semester, compute your standing honestly and re-aim: the final-grade calculator will tell you what each remaining exam must score, which turns vague anxiety into a set of specific, often surprisingly reachable targets.",
          "Then defend the position. Attend the review sessions, submit the small assignments (their weights are small but their points are nearly free), and treat office hours as the arbitrage they are — the person who sets the exam explaining what matters. None of this is glamorous. GPA never rewards glamour. It rewards exactly what its formula measures: consistent points, weighted by credits, accumulated without zeros.",
        ],
      },
    ],
  },
];

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug) || null;
}
