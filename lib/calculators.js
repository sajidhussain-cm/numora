// ── Numora calculator registry ─────────────────────────────────────────────
// Every calculator on the site is one entry here: its identity, its category,
// the client component that renders the instrument, and its guide — the
// editorial layer that sits under the tool on the same page. The guide is
// original copy written for Numora, and tests/run-tests.mjs refuses to pass
// if any guide is thin, lacks a formula, a worked example, or FAQs.
//
// Guide shape:
//   intro:    [paragraph, paragraph]
//   howTo:    [step, ...]
//   formula:  "the formula, in words and symbols"
//   formulaNote: "what the pieces mean / when the formula applies"
//   example:  { title, body, result }
//   mistakes: [common error, ...]
//   faqs:     [{ q, a }, ...]

export const CATEGORIES = [
  {
    slug: "money",
    name: "Money",
    blurb:
      "Loans, mortgages, savings and pay — the calculations where a small misunderstanding gets expensive. Each one shows its formula and a worked example, so you can check the answer before you trust it.",
  },
  {
    slug: "dates-time",
    name: "Dates & Time",
    blurb:
      "Exact ages, days between dates, and deadline arithmetic — counted the way calendars actually work, leap years and all.",
  },
  {
    slug: "health",
    name: "Health",
    blurb:
      "Reference numbers for your body — BMI, daily calories and body-fat estimates — with the formulas published and the limits stated plainly. Estimates for orientation, never a diagnosis.",
  },
  {
    slug: "study-numbers",
    name: "Study & Numbers",
    blurb:
      "Percentages, GPAs and grade targets — the numbers students actually lose sleep over, worked out step by step so the method is as clear as the answer.",
  },
];

// Homepage "Popular calculators" — a curated order based on what people
// most often need in a hurry (a payment before signing, an exact age for a
// form, a percentage mid-argument). Admin "featured" flags stay a separate,
// smaller set; this list drives the homepage's popular row.
export const POPULAR_SLUGS = [
  "loan-calculator",
  "percentage-calculator",
  "age-calculator",
  "bmi-calculator",
  "compound-interest-calculator",
  "gpa-calculator",
  "mortgage-calculator",
  "tip-calculator",
];

// Category photography (self-hosted in /public/images, verified real
// Unsplash photographs) — used by the homepage category cards and the
// category page banners.
export const CATEGORY_IMAGES = {
  money: {
    src: "/images/cat-money.jpg",
    alt: "A young seedling growing out of a pile of coins",
  },
  "dates-time": {
    src: "/images/cat-dates.jpg",
    alt: "An open paper planner with a cup of coffee",
  },
  health: {
    src: "/images/cat-health.jpg",
    alt: "A woman exercising on a mat in a bright room",
  },
  "study-numbers": {
    src: "/images/cat-study.jpg",
    alt: "A hand writing in a notebook at a wooden desk",
  },
};

export const CALCULATORS = [
  // ── Money ──────────────────────────────────────────────────────────────
  {
    slug: "loan-calculator",
    name: "Loan Calculator",
    category: "money",
    component: "LoanCalc",
    short:
      "Monthly payment, total interest and a month-by-month repayment schedule for any fixed-rate loan.",
    keywords: ["emi calculator", "loan payment", "amortization", "monthly payment"],
    guide: {
      intro: [
        "A loan quote usually leads with the amount you can borrow and hides the number that matters: what the borrowing costs. This calculator turns any fixed-rate loan — car, personal, student, or a small business loan — into its three honest figures: the monthly payment, the total interest over the life of the loan, and the balance remaining after every single payment.",
        "It assumes a fixed interest rate and equal monthly payments, which is how most installment loans work. If your loan has a variable rate, fees, or a balloon payment at the end, treat the result as the baseline to compare against — and read the mistakes section below before signing anything.",
      ],
      howTo: [
        "Enter the amount you plan to borrow (the principal).",
        "Enter the yearly interest rate as a percentage — the rate on the loan offer, not a monthly figure.",
        "Enter the term in months (5 years = 60 months).",
        "Read the payment, then scan the schedule: early payments are mostly interest, later ones mostly principal.",
      ],
      formula: "Payment = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)",
      formulaNote:
        "P is the amount borrowed, r is the monthly rate (yearly rate ÷ 100 ÷ 12), and n is the number of monthly payments. When the rate is 0%, the payment is simply P ÷ n.",
      example: {
        title: "A $20,000 car loan at 7.5% over 4 years",
        body: "Borrowing $20,000 at 7.5% a year for 48 months gives a monthly rate of 0.625%. Running the formula: the payment comes to $483.58 a month. Over 48 payments you hand over roughly $23,212 — so the car costs about $3,212 in interest on top of its price.",
        result: "≈ $483.58 / month · ≈ $3,212 total interest",
      },
      mistakes: [
        "Comparing loans by monthly payment alone. A longer term always lowers the payment while raising the total interest — compare the total cost, not the installment.",
        "Forgetting fees. Arrangement fees, insurance bundles and early-repayment charges sit outside this formula and can outweigh a slightly lower rate.",
        "Entering the term in years where months are expected. Five years is 60 payments, not 5.",
      ],
      faqs: [
        {
          q: "What is an EMI?",
          a: "EMI stands for Equated Monthly Installment — the fixed amount you pay each month until the loan is cleared. It is exactly what this calculator computes: every payment is the same size, but the split between interest and principal changes over time.",
        },
        {
          q: "Why is so much of my first payment interest?",
          a: "Interest is charged on the outstanding balance, and the balance is largest at the start. In the first month of the example loan, $125 of the $483.58 payment is interest. By the final month, only a few dollars are — the rest clears the balance.",
        },
        {
          q: "Does paying extra each month help?",
          a: "Yes, disproportionately. Extra payments attack the principal directly, so every later interest charge shrinks. Even one extra payment a year can cut months off a long loan — check your lender allows it without a penalty.",
        },
        {
          q: "Is this the same as what my bank will quote?",
          a: "For a standard fixed-rate installment loan, the payment should match to the cent. Differences usually come from fees added to the balance, a first payment taken on a different date, or a rate that is nominal rather than effective.",
        },
      ],
    },
  },
  {
    slug: "mortgage-calculator",
    name: "Mortgage Calculator",
    category: "money",
    component: "MortgageCalc",
    short:
      "The real monthly cost of a home — principal, interest, property tax, insurance and PMI, itemized.",
    keywords: ["mortgage payment", "house loan", "piti", "down payment"],
    guide: {
      intro: [
        "The advertised mortgage payment is only part of what leaves your account each month. Lenders collect property tax and home insurance alongside the loan payment, and if your down payment is under 20%, most add private mortgage insurance (PMI) on top. This calculator itemizes all of it, so the number you budget with is the number you will actually pay.",
        "Enter the tax as a yearly percentage of the home's price (1.1% is a reasonable placeholder in many US counties) and insurance as a yearly amount. PMI is estimated as a yearly percentage of the loan, and applies while your equity is below 20% of the home's value — that is, while the loan-to-value ratio is above 80%.",
      ],
      howTo: [
        "Enter the purchase price of the home.",
        "Enter your down payment — 20% or more of the price avoids PMI from day one.",
        "Enter the interest rate and the term in years (30 and 15 are the common choices).",
        "Add your yearly tax rate and insurance estimate to see the full monthly figure.",
      ],
      formula: "Monthly total = loan payment + (price × tax rate ÷ 12) + (insurance ÷ 12) + PMI",
      formulaNote:
        "The loan payment itself uses the standard amortization formula. Tax and insurance are collected monthly by the lender and held in escrow until the yearly bills arrive.",
      example: {
        title: "A $375,000 home with 20% down at 6%",
        body: "With $75,000 down, the loan is $300,000. At 6% over 30 years the principal-and-interest payment is $1,798.65. Property tax at 1.1% adds $343.75 a month and insurance at $1,800 a year adds $150 — a true monthly cost of $2,292.40, and no PMI, because the buyers own 20% of the home's value from day one (loan-to-value 80%).",
        result: "$2,292.40 / month all-in · $1,798.65 of it is the loan itself",
      },
      mistakes: [
        "Budgeting on the loan payment alone. Tax and insurance routinely add 20–30% on top — the single most common first-buyer shock.",
        "Ignoring PMI. On a smaller down payment it can add $100–$200 a month until you build 20% equity and have it removed.",
        "Comparing a 30-year and 15-year mortgage by payment only. The 15-year costs far more monthly but typically saves six figures of interest.",
      ],
      faqs: [
        {
          q: "What is PMI and when does it stop?",
          a: "Private mortgage insurance protects the lender, not you, when the down payment is under 20%. Once your balance falls to 80% of the home's value you can usually request its removal; at 78% it is typically cancelled automatically on conventional loans.",
        },
        {
          q: "What does escrow mean?",
          a: "Your lender holds the tax and insurance portions of your monthly payment in an escrow account and pays the yearly bills from it. It is why your total payment can change even with a fixed rate — if taxes or premiums rise, the monthly collection rises too.",
        },
        {
          q: "How much interest does a 30-year mortgage really cost?",
          a: "In the example above, the $300,000 loan at 6% repays about $647,500 in principal and interest over 30 years — roughly $347,500 of interest, more than the loan itself. Shorter terms and extra payments cut this dramatically.",
        },
        {
          q: "Should I put more than 20% down?",
          a: "Beyond removing PMI, a larger down payment shrinks every interest charge. But it also ties up cash you may need for moving, repairs and an emergency fund. The calculator lets you compare both ways with your real numbers.",
        },
      ],
    },
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    category: "money",
    component: "CompoundCalc",
    short:
      "See savings or investments grow year by year, with monthly contributions and the interest split out.",
    keywords: ["compound interest", "investment growth", "savings growth", "future value"],
    guide: {
      intro: [
        "Compound interest is interest earned on interest: each period's growth joins the principal, so the next period grows from a bigger base. It is the engine behind every savings account, pension and index fund — and the reason starting early beats saving more, given enough years.",
        "This calculator grows a starting amount plus an optional monthly contribution, and shows the balance, your total contributions, and the interest earned for every year — so you can see the moment growth starts outrunning what you put in.",
      ],
      howTo: [
        "Enter the amount you are starting with (0 is fine).",
        "Add a monthly contribution if you plan to keep adding.",
        "Enter the expected yearly return as a percentage, and the number of years.",
        "Choose how often interest compounds — monthly is typical for savings accounts; yearly is a conservative default for investments.",
      ],
      formula: "Future value = P × (1 + r)ⁿ + deposits × ((1 + r)ⁿ − 1) ÷ r",
      formulaNote:
        "r is the rate per compounding period and n is the total number of periods. The second term is the future value of a series of equal deposits — each deposit compounds for the time it has been invested. Deposits are treated as arriving at the end of each period, so a deposit earns no interest in the period it is made.",
      example: {
        title: "$10,000 at 5% for 10 years",
        body: "Left alone and compounded yearly, $10,000 at 5% becomes $16,288.95 — $6,288.95 of it is interest you never deposited. Add $100 a month (compounded monthly) and the deposits alone grow to about $15,528 over the same decade, of which roughly $3,528 is interest.",
        result: "$10,000 → $16,288.95 · interest earned $6,288.95",
      },
      mistakes: [
        "Expecting last decade's market returns to repeat. Use a cautious rate for planning (many planners use 5–7% for diversified investments, less for cash) and treat the output as a scenario, not a promise.",
        "Forgetting inflation. A balance that doubles in 20 years buys less than double if prices rose meanwhile — the purchasing power is what matters.",
        "Comparing rates with different compounding. A rate compounded monthly beats the same headline rate compounded yearly; this calculator lets you switch and see by how much.",
      ],
      faqs: [
        {
          q: "What is the Rule of 72?",
          a: "Divide 72 by your yearly rate to estimate how many years money takes to double. At 6%, about 12 years; at 9%, about 8. It is a shortcut, not exact — this calculator gives the precise figure.",
        },
        {
          q: "How is compound interest different from simple interest?",
          a: "Simple interest is paid only on the original principal, so growth is a straight line. Compound interest is paid on principal plus accumulated interest, so growth curves upward — slowly at first, then dramatically.",
        },
        {
          q: "Why does starting early matter so much?",
          a: "Because compounding needs time more than it needs money. $5,000 invested at 7% for 40 years becomes about $74,900; the same amount for 20 years becomes about $19,350. The first decade does the quiet work the last decade cashes in.",
        },
        {
          q: "Are the results guaranteed?",
          a: "No. Bank deposit rates are usually contractual, but investment returns vary year to year and can be negative. The calculator shows what a steady rate would produce — real returns arrive in a bumpier order that changes the path, though not the lesson.",
        },
      ],
    },
  },
  {
    slug: "savings-goal-calculator",
    name: "Savings Goal Calculator",
    category: "money",
    component: "SavingsGoalCalc",
    short:
      "Work backwards from a target — a house deposit, a car, a safety net — to the monthly amount that gets you there.",
    keywords: ["savings goal", "monthly savings", "house deposit", "save up"],
    guide: {
      intro: [
        "Most savings advice starts with what you can spare. This calculator starts with the goal instead: name the amount and the deadline, and it works backwards to the monthly deposit that lands you exactly on target, crediting the interest your savings earn along the way.",
        "It is the right tool for a house deposit, a wedding, a car bought in cash, or the classic three-to-six-month emergency fund. If the monthly figure it returns is more than you can manage, the honest levers are a later deadline or a smaller target — the calculator makes both trade-offs visible in seconds.",
      ],
      howTo: [
        "Enter the amount you want to end up with.",
        "Enter anything you have already saved toward it.",
        "Enter the yearly interest rate your savings account pays.",
        "Enter the number of years until you need the money — the monthly deposit appears instantly.",
      ],
      formula: "Monthly deposit = (Target − grown savings) × r ÷ ((1 + r)ⁿ − 1)",
      formulaNote:
        "Your existing savings are first grown at the monthly rate r for n months; the deposit then only has to cover the gap. Deposits are treated as made at the end of each month, so each one compounds only for the months that remain after it lands — the final deposit sits in the account for 0 months and earns nothing.",
      example: {
        title: "Saving $100,000 in 5 years at 6%",
        body: "Starting from zero, with savings earning 6% a year, the required deposit is about $1,433.28 a month. Over 60 months you deposit roughly $85,996 — interest quietly contributes the remaining $14,000 or so toward the target.",
        result: "≈ $1,433.28 / month · interest covers ≈ $14,000 of the goal",
      },
      mistakes: [
        "Setting the deadline by hope instead of by calendar. A goal needed in 5 years calculated over 6 produces a plan that fails in month 61.",
        "Counting a bonus or tax refund that is not guaranteed. Build the plan on income you control; treat windfalls as accelerators when they arrive.",
        "Leaving the money in a zero-interest account while assuming 6%. Match the rate in the calculator to the account the money will actually sit in.",
      ],
      faqs: [
        {
          q: "How big should an emergency fund be?",
          a: "The common guidance is three to six months of essential spending — rent, food, transport, minimum payments — not three months of salary. If your income is variable or you are the only earner, aim for the higher end.",
        },
        {
          q: "What if the monthly amount is too high?",
          a: "Extend the deadline first — time is the cheapest lever because interest helps more every month. If the date cannot move, shrink the target or plan a lump sum (a bonus, selling something) to reduce what the monthly deposit must cover.",
        },
        {
          q: "Should I save or pay off debt first?",
          a: "Compare rates. If a card charges 24% and savings pay 5%, every spare dollar does more work against the debt. A common sequence: build a small starter emergency fund, clear high-interest debt, then save toward goals in earnest.",
        },
        {
          q: "Does this account for inflation?",
          a: "No — the target is in today's money. For goals many years away (especially a house deposit), consider raising the target by roughly the inflation you expect, or revisit the plan yearly.",
        },
      ],
    },
  },
  {
    slug: "salary-calculator",
    name: "Salary Calculator",
    category: "money",
    component: "SalaryCalc",
    short:
      "Convert pay between hourly, weekly, monthly and yearly — for job offers, freelance rates and fair comparisons.",
    keywords: ["hourly to salary", "wage converter", "annual salary", "pay calculator"],
    guide: {
      intro: [
        "Job ads quote pay in whatever unit makes the number look best: an hourly rate, a monthly salary, a yearly package. This calculator converts between all of them on the same assumptions, so two offers — or a job and a freelance rate — can be compared honestly.",
        "The conversions are gross pay, before tax and deductions. The two assumptions that drive everything are hours per week (40 is the standard full-time week) and weeks per year (52). Change them to match your real contract — a 37.5-hour week or unpaid leave changes the answer more than people expect.",
      ],
      howTo: [
        "Enter the amount you know — an hourly rate, or a weekly, monthly or yearly salary.",
        "Tell the calculator which unit you entered.",
        "Set your contracted hours per week if they differ from 40.",
        "Read every other unit off the results table.",
      ],
      formula: "Yearly pay = hourly rate × hours per week × weeks per year",
      formulaNote:
        "Monthly pay is the yearly figure ÷ 12 — which is why a monthly salary is not simply four weeks of pay. There are about 4.33 weeks in an average month.",
      example: {
        title: "$25 an hour, full time",
        body: "At $25 an hour on a 40-hour week: $1,000 a week, about $4,333.33 a month, and $52,000 a year. Run the same job at 37.5 hours and the yearly figure falls to $48,750 — same hourly rate, different contract.",
        result: "$25/hr → $52,000 / year (40 hrs/week)",
      },
      mistakes: [
        "Multiplying a weekly wage by 4 to get the monthly figure. That quietly deletes about four weeks of pay a year — always go via the yearly total.",
        "Comparing a salaried offer with a freelance rate one-to-one. Freelancers fund their own leave, pension and gaps between clients; a common rule of thumb is to charge 1.3–1.5× the equivalent hourly wage.",
        "Forgetting unpaid time. If you take four weeks of unpaid leave, use 48 weeks per year — the calculator's weeks setting exists for exactly this.",
      ],
      faqs: [
        {
          q: "How many working hours are in a year?",
          a: "A full-time 40-hour week across 52 weeks is 2,080 hours. After public holidays and typical leave, the hours actually worked are often closer to 1,850–1,950 — which is why billing by the worked hour needs a higher rate than dividing salary by 2,080.",
        },
        {
          q: "Is the monthly figure before or after tax?",
          a: "Before tax — every figure here is gross pay. Take-home pay depends on your country's tax bands, pension and other deductions, which vary too much for one honest global calculator.",
        },
        {
          q: "How do I compare a salary with an hourly contract?",
          a: "Convert both to yearly gross first. Then weigh what the salary includes that the contract may not: paid leave, pension contributions, sick pay, job security and equipment. The yearly number is the starting point of the comparison, not the whole of it.",
        },
        {
          q: "What about overtime?",
          a: "Overtime is usually paid at a multiple of the hourly rate (1.5× is common). Work out your base hourly rate here, then multiply for the overtime hours separately — mixing them into the base conversion distorts every other figure.",
        },
      ],
    },
  },
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    category: "money",
    component: "DiscountCalc",
    short:
      "The price you will actually pay — including the extra-coupon trap, where 20% + 10% off is not 30% off.",
    keywords: ["sale price", "percent off", "coupon", "discount price"],
    guide: {
      intro: [
        "Sale tags are designed to feel bigger than they are. This calculator strips a price down to the number that matters — what you hand over at the till — and handles the two tricks that confuse everyone: a second discount applied on top of the first, and sales tax added back at the end.",
        "Stacked discounts multiply rather than add. '20% off, then an extra 10% off' sounds like 30% off, but the second discount applies to the already-reduced price, so the true saving is 28%. Retailers know this. Now you do too.",
      ],
      howTo: [
        "Enter the original price.",
        "Enter the main discount percentage.",
        "If there is a second coupon or extra-off deal, enter it too — it applies after the first.",
        "Add your local sales-tax rate if you want the final till total, tax included.",
      ],
      formula: "Final price = price × (1 − first%) × (1 − second%), then × (1 + tax%) if tax applies",
      formulaNote:
        "Each discount acts on the price left after the previous one. That is why stacked percentages never simply add up — the base shrinks every time.",
      example: {
        title: "$250 jacket, 20% off plus an extra 10% coupon",
        body: "First discount: $250 falls to $200. The extra 10% applies to $200, not $250, taking it to $180. Total saved: $70 — an effective discount of 28%, not the 30% the two tags suggest.",
        result: "You pay $180 · you save $70 (28% effective)",
      },
      mistakes: [
        "Adding stacked percentages. 20% + 10% is 28% in real money, and the gap grows with bigger numbers — 50% + 50% is 75% off, not free.",
        "Forgetting tax is charged on the discounted price in most places — which is the one piece of good news in the whole transaction.",
        "Judging a deal by the percentage instead of the final price. 60% off an inflated 'original' price can still lose to a fair price elsewhere; compare what you pay, not what you 'save'.",
      ],
      faqs: [
        {
          q: "Why is 20% + 10% not 30% off?",
          a: "Because the second percentage is taken from a smaller number. After 20% off, $250 is $200; 10% of $200 is $20, not $25. Total discount $70 on $250 is 28%. Percentages of different bases never add directly.",
        },
        {
          q: "How do I find the original price from a sale price?",
          a: "Divide the sale price by (1 − discount). A $180 price after 20% off came from $180 ÷ 0.8 = $225. It is the reverse of the calculation this page performs.",
        },
        {
          q: "Is a bigger percentage always a better deal?",
          a: "No. Percentages describe the markdown, not the value. A $90 item at 10% off ($81) beats a $120 item at 30% off ($84). Always compare final prices for the same product.",
        },
        {
          q: "Does the order of two discounts matter?",
          a: "For the final price, no — multiplication is commutative, so 20% then 10% equals 10% then 20%. It can matter for store rules (some coupons exclude sale items), but not for the arithmetic.",
        },
      ],
    },
  },
  {
    slug: "tip-calculator",
    name: "Tip Calculator",
    category: "money",
    component: "TipCalc",
    short:
      "Tip fairly and split the bill evenly — tip amount, total, and exactly what each person owes.",
    keywords: ["tip", "split the bill", "gratuity", "per person"],
    guide: {
      intro: [
        "Two small embarrassments live at the end of every group meal: working out the tip, and dividing the total without a five-minute negotiation. This calculator settles both — enter the bill, choose the tip percentage, say how many people are splitting, and everyone sees the same fair number.",
        "Customs differ by country. In much of the US, 15–20% is standard for table service; in many other countries 10% is generous and in some, tipping is not expected at all. The calculator does not judge — it just makes whatever percentage you choose easy to pay.",
      ],
      howTo: [
        "Enter the bill total before tip.",
        "Choose or type the tip percentage you want to leave.",
        "Enter how many people are splitting the bill.",
        "Each person pays the per-person figure — tip already included.",
      ],
      formula: "Tip = bill × tip% · Total = bill + tip · Per person = total ÷ people",
      formulaNote:
        "Splitting after adding the tip keeps the proportions fair: everyone shares the tip in the same ratio as the bill, rather than the last payer covering it.",
      example: {
        title: "A $100 bill, 15% tip, four friends",
        body: "The tip is $15, making a total of $115. Split four ways, each person pays $28.75 — of which $3.75 is their share of the tip.",
        result: "Tip $15 · total $115 · $28.75 each",
      },
      mistakes: [
        "Tipping on the after-tax total when you meant the pre-tax bill (or the reverse). Decide which base your percentage refers to — in many places the custom is the pre-tax amount.",
        "Splitting the bill but not the tip, so one person quietly covers everyone's gratuity.",
        "Double-tipping: some restaurants add a service charge and still leave a tip line on the receipt. Check the bill before adding more.",
      ],
      faqs: [
        {
          q: "How much should I tip?",
          a: "It depends where you are. US table service: 15–20% is customary, 20%+ for excellent service. UK: 10–12.5% is common, sometimes added as a service charge. Much of East Asia: tipping is not customary. When travelling, a quick search for local custom saves awkwardness.",
        },
        {
          q: "Should the tip be calculated before or after tax?",
          a: "The widespread custom is on the pre-tax subtotal, since tax is not part of the service you received. In practice many people tip on the total for simplicity — the difference on most meals is small.",
        },
        {
          q: "What if everyone ordered very different amounts?",
          a: "An even split is a social choice, not a mathematical one. If one person had a salad and another had steak and wine, itemizing is fairer — add each person's items, then apply the same tip percentage to each subtotal.",
        },
        {
          q: "How do I tip on a card without cash?",
          a: "Most card machines let you add a tip before paying, or write it on the receipt for the server to add. Where staff rely on tips, cash is still often preferred because it reaches them directly and immediately.",
        },
      ],
    },
  },

  // ── Dates & Time ───────────────────────────────────────────────────────
  {
    slug: "age-calculator",
    name: "Age Calculator",
    category: "dates-time",
    component: "AgeCalc",
    short:
      "Your exact age in years, months and days — plus total days lived and a countdown to your next birthday.",
    keywords: ["how old am i", "age in days", "date of birth", "next birthday"],
    guide: {
      intro: [
        "\"How old are you?\" has a more interesting answer than a single number. This calculator gives your age the way official forms want it — exact years, months and days — and the way curiosity wants it: total days lived, weeks, and the countdown to your next birthday.",
        "Age arithmetic is trickier than it looks because months have different lengths and leap years insert an extra day. The calculator borrows days and months the same way a calendar does, so a person born on the 31st or on 29 February is handled correctly.",
      ],
      howTo: [
        "Enter the date of birth.",
        "Leave the second date as today, or set any date — a school cutoff, a retirement date, a form's deadline.",
        "Read the exact age, the totals, and when the next birthday falls.",
      ],
      formula: "Subtract the dates calendar-style: years, then months, then days — borrowing from the previous month when the days go negative",
      formulaNote:
        "That borrowing step is where most quick calculations go wrong. If you were born on the 20th and today is the 5th, the leftover days are counted against the length of last month — 30 or 31 days, or 28/29 in February.",
      example: {
        title: "Born 15 June 1990, checked on 1 December 2026",
        body: "The exact age is 36 years, 5 months and 16 days — a total of 13,318 days alive. The next birthday is 15 June 2027, when this person turns 37.",
        result: "36 years, 5 months, 16 days · 13,318 days total",
      },
      mistakes: [
        "Dividing total days by 365.25 and calling it exact. It drifts by days around birthdays and leap years — fine for a guess, wrong for a form.",
        "Counting age at last birthday when a form asks for age at a future date (school entry, pension eligibility). Set the second date to the date that matters.",
        "Forgetting that 29 February birthdays are usually observed on 1 March in common years for official purposes — the calculator follows that convention.",
      ],
      faqs: [
        {
          q: "Why does my age in days change by more than 7 between weekly checks?",
          a: "It shouldn't — total days increase by exactly the days elapsed. If a figure jumps oddly, one of the two dates was probably entered in a different format (day/month swapped). This calculator always uses unambiguous date pickers.",
        },
        {
          q: "How old will I be in a given year?",
          a: "Subtract your birth year from that year, then subtract one more if your birthday has not yet occurred by the date you care about. Or set that date in the calculator and read the exact answer.",
        },
        {
          q: "What is a golden birthday?",
          a: "The birthday when you turn the age of your birth date — born on the 15th, your golden birthday is your 15th. The calculator's next-birthday countdown is the tool people usually use to plan one.",
        },
        {
          q: "Is age calculated differently in some cultures?",
          a: "Yes. Traditional East Asian age reckoning counts a newborn as one and adds a year at New Year rather than the birthday, though South Korea officially switched to the international system in 2023. This calculator uses the international (Western) convention used on official documents.",
        },
      ],
    },
  },
  {
    slug: "days-between-dates-calculator",
    name: "Days Between Dates Calculator",
    category: "dates-time",
    component: "DaysBetweenCalc",
    short:
      "The exact number of days between two dates — with working days and weekends counted separately.",
    keywords: ["days between", "date difference", "working days", "how many days until"],
    guide: {
      intro: [
        "Contracts, notice periods, project plans and visa rules all speak in days — and all count them slightly differently. This calculator gives you every version at once: the total calendar days between two dates, the split into years/months/days, and how many of those days are working days versus weekends.",
        "The convention used is the standard one: the count is the difference between the dates, so from Monday to Tuesday is one day. If you need to include both endpoints (as some contracts do), add one to the total.",
      ],
      howTo: [
        "Enter the start date.",
        "Enter the end date — it must be after the start.",
        "Read the total days, the calendar breakdown, and the working-day count.",
      ],
      formula: "Total days = end date − start date · Working days = 5 per full week, plus the weekdays in the remaining partial week",
      formulaNote:
        "Weekends are Saturday and Sunday. Public holidays are not deducted — they differ by country and even by region, so subtract your local holidays from the working-day figure if your deadline observes them.",
      example: {
        title: "1 January 2026 to 31 December 2026",
        body: "The span is 364 days — 52 full weeks. Of those, 260 are weekdays and 104 fall on weekends. It is also, read calendar-style, 11 months and 30 days.",
        result: "364 days · 260 working days · 104 weekend days",
      },
      mistakes: [
        "Counting both endpoints when the other party counts neither — the classic off-by-one in notice periods. Agree the convention before relying on the number.",
        "Assuming every month has 30 days. Across a long span that shortcut can be out by a week; the calendar breakdown here uses real month lengths.",
        "Forgetting holidays sit inside the working-day count. A '20 working days' deadline spanning Christmas week contains far fewer actual office days.",
      ],
      faqs: [
        {
          q: "Does the count include the start and end dates?",
          a: "The total is the mathematical difference: it counts the days you must travel to get from the start date to the end date, so the start day itself is not counted but the end day is the arrival. For an inclusive count of both endpoints, add 1.",
        },
        {
          q: "How many days are in a year, exactly?",
          a: "365 in a common year, 366 in a leap year (when February has 29 days). Years divisible by 4 are leap years, except century years, which must be divisible by 400 — so 2000 was a leap year but 1900 was not.",
        },
        {
          q: "What counts as a working day?",
          a: "Monday to Friday, excluding public holidays. This calculator excludes only the weekends; if your context also excludes holidays, subtract the holidays that fall on weekdays inside your range.",
        },
        {
          q: "Why do I get a different answer counting on my fingers?",
          a: "Usually the off-by-one convention, or a month-length assumption. Finger counting often treats the start day as day 1 (inclusive) while date subtraction treats it as day 0. Both are defensible — the calculator states its convention so you can adjust.",
        },
      ],
    },
  },
  {
    slug: "date-calculator",
    name: "Date Calculator",
    category: "dates-time",
    component: "DateCalc",
    short:
      "Add or subtract days from any date — deadlines, due dates, notice periods and '90 days from now', answered exactly.",
    keywords: ["add days to date", "90 days from now", "deadline date", "subtract days"],
    guide: {
      intro: [
        "\"Within 90 days of signing\" — of what date, exactly? This calculator takes a starting date, adds or subtracts any number of days, and returns the resulting date and its day of the week, handling month lengths and leap years automatically.",
        "It is the tool for invoice terms, trial periods, prescription refills, warranty windows, and every form that states a duration instead of a date. Counting forward on a calendar by hand is where off-by-a-month errors are born.",
      ],
      howTo: [
        "Enter the starting date.",
        "Enter the number of days — positive to go forward, negative to go back.",
        "Read the resulting date and its weekday.",
      ],
      formula: "Result = start date + N days, rolled forward through real month lengths and leap years",
      formulaNote:
        "There is no shortcut formula — the calculation walks the actual calendar. That is precisely why it is reliable across February, month-ends and year boundaries where mental arithmetic is not.",
      example: {
        title: "90 days from 1 January 2026",
        body: "Adding 90 days to Thursday 1 January 2026 lands on Wednesday 1 April 2026 — crossing a 31-day January, a 28-day February and a 31-day March on the way.",
        result: "1 Jan 2026 + 90 days = Wednesday, 1 April 2026",
      },
      mistakes: [
        "Treating 'one month' as a fixed number of days. Month arithmetic has no single universal answer — some systems roll 31 January forward to 3 March, others clamp to the end of February. This calculator avoids the ambiguity: it adds exact days only, through real month lengths. When a term is written in months, check the rule your contract or form uses.",
        "Assuming business terms count calendar days when they count working days — or the reverse. If your term is in working days, use the Days Between Dates calculator to check both directions.",
        "Losing a day at the boundary: 'within 30 days' usually means the deadline is day 30 itself. Verify whether your deadline is the result date or the day before.",
      ],
      faqs: [
        {
          q: "What date is 30 days from today?",
          a: "Set today's date as the start and 30 as the days — the calculator answers with the exact date and weekday. It is deliberately not hard-coded here, because 'today' changes and the honest answer must be computed, not quoted.",
        },
        {
          q: "How do I subtract days?",
          a: "Enter a negative number: −45 from a date gives the date 45 days earlier. Useful for 'submit 45 days before the event' deadlines.",
        },
        {
          q: "Does it handle leap years?",
          a: "Yes. Adding days across February in a leap year counts 29 February; in a common year the same span lands one day later in March. The example above crosses a common-year February.",
        },
        {
          q: "What is 10,000 days after a date?",
          a: "Enter it — people use big round numbers for milestones like a child's 10,000th day alive (about age 27⅓). The calculator handles any span you type, forward or back.",
        },
      ],
    },
  },

  // ── Health ─────────────────────────────────────────────────────────────
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    category: "health",
    component: "BmiCalc",
    short:
      "Your Body Mass Index from height and weight, the WHO category it falls in, and the healthy weight range for your height.",
    keywords: ["body mass index", "bmi chart", "healthy weight", "weight category"],
    guide: {
      intro: [
        "Body Mass Index is a screening number: your weight scaled by your height, used worldwide as a first-pass indicator of whether a person is underweight, in the healthy range, overweight, or obese. This calculator gives your BMI, its World Health Organization category, and the healthy weight range for your height — in metric or imperial units.",
        "Read it as a signpost, not a verdict. BMI cannot tell muscle from fat, so a strength athlete can score 'overweight' with low body fat, and an older adult can score 'healthy' with too little muscle. The formula section explains exactly what the number is, and the FAQs cover when to use a better tool.",
      ],
      howTo: [
        "Choose metric (kg / cm) or imperial (lb / feet & inches).",
        "Enter your weight and height — measure height without shoes, in the morning if you want the flattering version.",
        "Read your BMI, its category, and the healthy weight band for your height.",
      ],
      formula: "BMI = weight (kg) ÷ height (m)²",
      formulaNote:
        "The WHO bands for adults: under 18.5 underweight · 18.5–24.9 healthy · 25–29.9 overweight · 30 and above obese. The bands were designed for population screening of adults, not for children, pregnancy, or athletes.",
      example: {
        title: "70 kg at 175 cm",
        body: "Height in meters is 1.75, and 1.75² is 3.0625. Dividing 70 by 3.0625 gives a BMI of 22.9 — comfortably inside the healthy band. For this height, the healthy weight range runs from about 56.7 kg to 76.3 kg.",
        result: "BMI 22.9 · Healthy weight",
      },
      mistakes: [
        "Entering height in meters where centimeters are expected (or the reverse) — the fastest way to a BMI of 0.2 or 2,290. The unit toggle exists so you never convert by hand.",
        "Applying adult bands to children. Under-18s are assessed with age-and-sex percentile charts, not the fixed WHO cut-offs.",
        "Treating a single reading as a diagnosis. BMI starts conversations about health; blood pressure, waist size, fitness and blood work finish them.",
      ],
      faqs: [
        {
          q: "What is a healthy BMI?",
          a: "For most adults, 18.5 to 24.9. It is a range, not a target — anywhere inside it is considered healthy by the WHO, and factors like muscle mass and where fat is carried matter as much as the number.",
        },
        {
          q: "Why does BMI mislead for athletes?",
          a: "The formula only sees total weight. Muscle is denser than fat, so a muscular person weighs more at the same size and scores higher. A body-fat estimate or waist measurement gives a fairer picture for very muscular builds.",
        },
        {
          q: "Is BMI different for men and women?",
          a: "The formula and the adult bands are the same for both sexes. Body composition at a given BMI does differ on average — women typically carry a higher fat percentage at the same BMI — which is one reason clinicians read it alongside other measures.",
        },
        {
          q: "How much should I weigh for my height?",
          a: "The calculator prints the healthy band for your height (BMI 18.5–24.9 converted back into weight). Aim anywhere inside it; the middle of the band is a reasonable planning target, not a medical prescription.",
        },
      ],
    },
  },
  {
    slug: "calorie-calculator",
    name: "Calorie Calculator",
    category: "health",
    component: "CalorieCalc",
    short:
      "Your daily calorie needs — BMR, maintenance calories for your activity level, and targets for losing or gaining.",
    keywords: ["tdee", "bmr", "daily calories", "maintenance calories", "calorie deficit"],
    guide: {
      intro: [
        "Every diet plan, meal-prep service and fitness app quietly runs on two numbers: your BMR — the calories your body burns just staying alive — and your TDEE, the larger total you burn in a normal day. This calculator estimates both with the Mifflin–St Jeor equation, the formula dietitians most commonly use, and turns them into practical targets for losing, maintaining, or gaining weight.",
        "Treat the output as a well-informed starting estimate, not a measurement. Real energy needs vary with muscle mass, hormones, sleep, and how much you fidget. The honest method: eat at the estimate for two to three weeks, watch the trend of your weight, and adjust by 100–200 calories based on what actually happens.",
      ],
      howTo: [
        "Enter your sex, age, weight and height (metric or imperial).",
        "Pick the activity level that honestly matches a typical week — most people overestimate this.",
        "Read your BMR and maintenance calories, then the loss and gain targets (maintenance ∓ 500).",
      ],
      formula: "BMR (men) = 10×kg + 6.25×cm − 5×age + 5 · BMR (women) = same − 161 · TDEE = BMR × activity factor",
      formulaNote:
        "Activity factors: sedentary 1.2 · light exercise 1.375 · moderate 1.55 · heavy 1.725 · athlete 1.9. A 500-calorie daily deficit is the classic route to roughly half a kilogram (about a pound) of weight change per week.",
      example: {
        title: "A sedentary 30-year-old man, 70 kg, 175 cm",
        body: "BMR = 700 + 1,093.75 − 150 + 5 = 1,649 calories a day at complete rest. At a sedentary activity factor of 1.2, maintenance is about 1,979 calories. Eating near 1,479 targets steady loss; near 2,479, steady gain.",
        result: "BMR 1,649 · maintenance ≈ 1,979 cal/day",
      },
      mistakes: [
        "Choosing the activity level you aspire to rather than the one you live. Three gym sessions a week with a desk job is 'light' or 'moderate', not 'heavy' — and the error is hundreds of calories a day.",
        "Cutting below your BMR for long stretches. Very low intakes are hard to sustain, cost muscle, and belong under medical supervision, not a calculator's say-so.",
        "Trusting the number over the trend. The scale over 2–3 weeks is the ground truth; the calculator is the hypothesis.",
      ],
      faqs: [
        {
          q: "What is the difference between BMR and TDEE?",
          a: "BMR is the energy cost of existing — breathing, circulation, cell repair — measured at complete rest. TDEE adds everything else: walking, working, exercising, even fidgeting. You should essentially never eat below BMR for long; you manage weight by eating around TDEE.",
        },
        {
          q: "How big a deficit is safe?",
          a: "A common, sustainable range is 300–500 calories a day, producing roughly 0.25–0.5 kg of loss per week. Faster loss is possible but harder to sustain and more likely to cost muscle; anyone with a medical condition should plan with a professional.",
        },
        {
          q: "Why is my result different from another calculator's?",
          a: "Older calculators often use the Harris–Benedict equation, which tends to read slightly higher. Mifflin–St Jeor is generally considered the more accurate of the two for modern adults, which is why this site uses it. The difference is usually under 5%.",
        },
        {
          q: "Do I need to eat back exercise calories?",
          a: "If your activity level already includes your training, no — they are counted. If you set 'sedentary' and then add exercise separately, double-counting is the risk. Pick one consistent method and judge by your weight trend.",
        },
      ],
    },
  },
  {
    slug: "body-fat-calculator",
    name: "Body Fat Calculator",
    category: "health",
    component: "BodyFatCalc",
    short:
      "Estimate body-fat percentage from tape measurements with the US Navy method — no scales or scans required.",
    keywords: ["body fat percentage", "navy method", "body composition", "tape measure"],
    guide: {
      intro: [
        "Scales tell you weight; they cannot tell you what the weight is made of. This calculator estimates your body-fat percentage from three tape measurements using the circumference method developed for the US Navy — the same approach used to assess thousands of service members because it needs nothing but a measuring tape.",
        "Expect an estimate within roughly 3–4 percentage points of a laboratory measurement when the tape work is careful. That is far more useful than BMI for tracking real change: if your weight is steady but your waist shrinks, you are gaining muscle and losing fat, and this number will show it when the scale will not.",
      ],
      howTo: [
        "Measure your neck just below the larynx, keeping the tape level.",
        "Measure your waist at the navel (men) or at its narrowest point (women) — relaxed, after breathing out, tape snug but not compressing.",
        "Women also measure hips at the widest point. Enter height and let the formula work.",
      ],
      formula: "(All measurements in inches) Men: 86.010 × log₁₀(waist − neck) − 70.041 × log₁₀(height) + 36.76 · Women: 163.205 × log₁₀(waist + hip − neck) − 97.684 × log₁₀(height) − 78.387",
      formulaNote:
        "The method infers body density from circumferences: fat distributes around the waist and hips, while the neck measurement corrects for overall frame and muscle. Measurements are converted to inches inside the calculator.",
      example: {
        title: "A man, 175 cm tall, neck 38 cm, waist 85 cm",
        body: "Waist minus neck is 47 cm (18.5 in). Running the Navy formula gives a body-fat estimate of about 17.0% — inside the 'fit' band for men (14–17% is athletic-to-fit territory, 18–24% average).",
        result: "≈ 17.0% body fat · Fit",
      },
      mistakes: [
        "Measuring the waist where trousers sit instead of at the navel (men) — several centimeters lower and several percent wrong.",
        "Pulling the tape tight. It should lie flat and snug without indenting the skin; a compressed waist flatters the result and ruins the tracking.",
        "Comparing readings taken under different conditions. Measure at the same time of day, ideally morning, for a trend you can trust.",
      ],
      faqs: [
        {
          q: "What is a healthy body-fat percentage?",
          a: "For men: roughly 14–17% is fit, 18–24% average, 25%+ is considered obese range. For women, who carry essential fat differently: 21–24% is fit, 25–31% average, 32%+ obese range. Athletes sit lower; essential minimums are about 2–5% for men and 10–13% for women.",
        },
        {
          q: "How accurate is the Navy method?",
          a: "Studies put it within about ±3–4 percentage points of hydrostatic weighing for most people when measurements are taken carefully. It is less reliable at extremes of muscularity or obesity — but for tracking your own trend over months, consistency matters more than absolute precision.",
        },
        {
          q: "Is body fat percentage better than BMI?",
          a: "For individuals, usually yes: it distinguishes fat from muscle, which BMI cannot. BMI remains useful for population statistics and as a quick screen. The two together — plus a waist measurement — give a solid picture without any expensive equipment.",
        },
        {
          q: "Why do I need my neck measurement?",
          a: "The neck acts as a control for frame size and lean mass. Two people with the same waist but different necks have different builds; subtracting the neck keeps the formula from calling every broad person fat.",
        },
      ],
    },
  },

  // ── Study & Numbers ────────────────────────────────────────────────────
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    category: "study-numbers",
    component: "PercentageCalc",
    short:
      "All three percentage questions in one place: percent of a number, one number as a percent of another, and percentage change.",
    keywords: ["percent of", "percentage increase", "percentage change", "what percent"],
    guide: {
      intro: [
        "Nearly every percentage question on earth is one of three shapes: What is X% of Y? X is what percent of Y? And: something changed from X to Y — by what percent? This calculator answers all three, because the most common percentage error is not arithmetic; it is picking the wrong shape for the question.",
        "Percentages are everywhere money and grades meet: discounts, tax, exam scores, interest, statistics quoted in headlines. The guide below explains each shape with the same numbers the calculator uses, so you can sanity-check any result by hand.",
      ],
      howTo: [
        "Choose the tab that matches your question's shape.",
        "For 'percent of': enter the percentage and the number it acts on.",
        "For 'what percent': enter the part and the whole. For 'change': enter the old value and the new value.",
      ],
      formula: "X% of Y = X ÷ 100 × Y · Part as percent = part ÷ whole × 100 · Change = (new − old) ÷ old × 100",
      formulaNote:
        "The base — the number a percentage is taken of — is everything. A rise from 80 to 100 is +25% (base 80); the fall back from 100 to 80 is −20% (base 100). Same journey, different percentages.",
      example: {
        title: "Three questions, three shapes",
        body: "20% of 150 is 30. 45 out of 180 is 25%. And a score rising from 80 to 100 is a 25% increase — not 20%, because the change (20) is measured against where it started (80), not where it landed.",
        result: "30 · 25% · +25%",
      },
      mistakes: [
        "Measuring change against the new value instead of the old one. Percentage change is always relative to the starting point.",
        "Confusing percentage points with percent. An interest rate rising from 4% to 5% rose by 1 percentage point — which is a 25% relative increase. Headlines exploit this confusion constantly.",
        "Averaging percentages from different bases. 50% of 10 students and 10% of 200 students do not average to 30% of anything meaningful.",
      ],
      faqs: [
        {
          q: "How do I calculate a percentage of a number in my head?",
          a: "Find 10% first (move the decimal one place left), then build: 20% is double that, 5% is half of it, 1% is another decimal shift. 35% of 240: 10% is 24, so 30% is 72 and 5% is 12 — total 84.",
        },
        {
          q: "What is the difference between percent and percentage points?",
          a: "Percentage points measure the gap between two percentages: 4% → 5% is +1 percentage point. Percent measures relative change: that same move is +25%. Both are correct; they answer different questions, and swapping them is a classic way statistics get distorted.",
        },
        {
          q: "Why doesn't a 25% rise followed by a 25% fall return to the start?",
          a: "Because the base changes. 100 rises 25% to 125; then 25% of 125 is 31.25, so the fall lands at 93.75. To undo a 25% rise you need a 20% fall — the calculator's change tab shows both directions honestly.",
        },
        {
          q: "How do I turn a fraction or decimal into a percent?",
          a: "Divide the part by the whole and multiply by 100. Three quarters: 3 ÷ 4 = 0.75, which is 75%. The 'what percent' tab does exactly this.",
        },
      ],
    },
  },
  {
    slug: "gpa-calculator",
    name: "GPA Calculator",
    category: "study-numbers",
    component: "GpaCalc",
    short:
      "Your grade point average on the standard 4.0 scale, weighted properly by credit hours.",
    keywords: ["gpa", "grade point average", "4.0 scale", "credit hours"],
    guide: {
      intro: [
        "Your GPA is not the average of your grades — it is the average of your grade points, weighted by how many credit hours each course carries. An A in a 4-credit course lifts you four times as much as an A in a 1-credit lab. This calculator does that weighting properly, course by course, on the standard 4.0 scale.",
        "Add a row per course, set its credits and the grade you earned (or expect to earn), and the GPA updates live. It is the fastest honest way to answer 'what will this semester do to my GPA?' before the results are official.",
      ],
      howTo: [
        "Add one row for each course.",
        "Enter the course's credit hours — they are on your syllabus or student portal.",
        "Select the letter grade for each course.",
        "Read your GPA, total credits and quality points at the bottom.",
      ],
      formula: "GPA = Σ (grade points × credit hours) ÷ Σ credit hours",
      formulaNote:
        "Standard 4.0 scale: A/A+ = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7, F = 0. Some schools weight honors or AP courses on a 5.0 scale — this calculator uses the unweighted 4.0 standard.",
      example: {
        title: "Two courses: an A and a B",
        body: "An A (4.0) in a 4-credit course earns 16 quality points; a B (3.0) in a 3-credit course earns 9. Total 25 points over 7 credits gives a GPA of 3.57 — not the 3.5 a plain average of the two grades would suggest.",
        result: "GPA 3.57 · 7 credits · 25 quality points",
      },
      mistakes: [
        "Averaging letter grades without credits. A 1-credit A cannot rescue a 4-credit C the way a simple average pretends.",
        "Using a 5.0 weighted scale where a transcript uses 4.0 (or the reverse). Check which scale your school reports before comparing with anyone.",
        "Forgetting that an F still consumes its credit hours. A failed 3-credit course drags the denominator up with zero points — the single most expensive line on a transcript.",
      ],
      faqs: [
        {
          q: "What is a good GPA?",
          a: "Context decides: 3.0 is the classic 'good standing' line, 3.5+ is competitive for many honors programs and internships, and graduate schools often look hardest at the last two years and at grades in the subject itself. A rising trend genuinely counts in your favour.",
        },
        {
          q: "How do I raise my GPA?",
          a: "Mathematically, new strong grades dilute old weak ones — but slowly, because the denominator keeps growing. The highest-leverage moves: retake a failed course if your school replaces the grade, and protect the high-credit courses, where each grade moves the average most.",
        },
        {
          q: "Does one bad semester ruin my GPA?",
          a: "No — it dents it in proportion to its credits. Twenty credits at C grade (2.0 points) among 120 move an otherwise 3.6 average to 3.33. What admissions and employers notice is the direction of travel afterwards.",
        },
        {
          q: "What are quality points?",
          a: "Grade points multiplied by credit hours — the currency GPA is counted in. A 4-credit A is 16 quality points. Universities use them for honors calculations and academic standing, and the calculator shows yours so you can verify the math by hand.",
        },
      ],
    },
  },
  {
    slug: "weighted-grade-calculator",
    name: "Weighted Grade Calculator",
    category: "study-numbers",
    component: "WeightedGradeCalc",
    short:
      "Your current course grade from assignments weighted by their share of the final mark.",
    keywords: ["weighted grade", "course grade", "grade so far", "assignments weight"],
    guide: {
      intro: [
        "When a syllabus says the midterm is worth 30% and the final 50%, your grade is not the average of your scores — it is each score scaled by its weight. This calculator tracks that running total: enter each completed assignment with its score and its weight, and it shows both your average on the work done so far and how much of your final grade is already banked.",
        "The distinction matters. A student with 86% on completed work that carries 40% of the grade has banked 34.4 points of their final mark — and still has 60 points in play. Both numbers are here, because they answer different questions: 'how am I doing?' and 'how much is settled?'",
      ],
      howTo: [
        "Add a row for each graded item you have completed.",
        "Enter your score as a percentage and the item's weight from the syllabus.",
        "Read your current average (completed work only) and the share of the final grade already earned.",
        "Pair it with the Final Grade Calculator to see what the remaining work must score.",
      ],
      formula: "Current average = Σ (score% × weight) ÷ Σ weights of completed work",
      formulaNote:
        "Weights should be the percentages from your syllabus and eventually total 100. Until everything is graded, the denominator is only the weight completed so far — that is what makes the average honest mid-course.",
      example: {
        title: "Quizzes at 80%, essays at 90%",
        body: "Quizzes worth 40% of the grade, scored at 80%, contribute 32 points; essays worth 60%, scored at 90%, contribute 54. With all work complete, the course grade is 86% — the weighted average of the two, pulled toward the heavier essays.",
        result: "Course grade 86% · all weight accounted for",
      },
      mistakes: [
        "Averaging scores without weights — a 10% quiz then counts as much as a 50% final, and the estimate can be off by a full letter grade.",
        "Entering weights as decimals in one row and percentages in another. Keep every weight in the same units (the syllabus's percentages).",
        "Treating the current average as the final grade when most weight is still ungraded. Check the 'weight used' figure — 86% with only 20% of the grade settled is a promise, not a result.",
      ],
      faqs: [
        {
          q: "What if my weights don't add to 100?",
          a: "Mid-course they usually don't — the missing weight is work not yet graded, and the calculator's average correctly divides by completed weight only. If the course is finished and weights still don't total 100, a component is missing or the syllabus uses points instead of percentages.",
        },
        {
          q: "My course uses points, not percentages. Can I still use this?",
          a: "Yes — convert each component to a percentage of its own maximum (score ÷ max × 100) and use its share of total points as the weight. A 200-point midterm in a 1,000-point course has weight 20.",
        },
        {
          q: "What does 'earned percent of total' mean?",
          a: "It is the floor of your final grade: the points already locked in even if everything remaining scored zero. Comparing it with your target tells you how much room the remaining work has to work with.",
        },
        {
          q: "How do dropped lowest scores affect this?",
          a: "If your course drops the lowest quiz, simply leave that row out — but note its weight then redistributes across the remaining items in most syllabi, so increase their weights proportionally or check with your instructor's stated method.",
        },
      ],
    },
  },
  {
    slug: "final-grade-calculator",
    name: "Final Grade Calculator",
    category: "study-numbers",
    component: "FinalGradeCalc",
    short:
      "Exactly what you need on the final exam to hit your target grade — including when the target is already safe, or already gone.",
    keywords: ["final exam grade needed", "what do i need on the final", "target grade"],
    guide: {
      intro: [
        "The most-asked question of every exam season: 'What do I need on the final?' This calculator answers it precisely — enter your current grade, how much of the course is already graded, and the grade you want, and it returns the exact final-exam score required.",
        "It also tells you the two answers students secretly need just as much: 'already secured' — when your target is mathematically locked in even with a zero — and 'unreachable', when no exam score can get there and the honest move is to re-aim at the highest grade still possible. Both are better known before the exam than after.",
      ],
      howTo: [
        "Enter your current grade as a percentage (the Weighted Grade Calculator can work it out).",
        "Enter how much of the total grade is already completed, as a percentage — if the final is worth 30%, you have completed 70%.",
        "Enter the course grade you are targeting.",
        "Read the required final score — and its verdict: possible, secured, or unreachable.",
      ],
      formula: "Needed = (target − current × completed weight) ÷ remaining weight",
      formulaNote:
        "Your current grade is first converted into banked points: a current 88% with 70% of the grade completed means 61.6 points are locked in. The final must supply the rest of the target from the weight that remains.",
      example: {
        title: "88% so far, final worth 30%, target 85%",
        body: "Banked points: 88% × 70% = 61.6. The target needs 85, so the final must contribute 23.4 points from its 30% weight: 23.4 ÷ 30 = 78%. A 78 on the final lands exactly on 85 for the course.",
        result: "Score 78% on the final to finish with 85%",
      },
      mistakes: [
        "Entering the final's weight where the completed weight belongs. If the final is worth 30%, completed is 70 — swapping them produces fantasy numbers in both directions.",
        "Using a current grade that includes the final's category already (some portals show a running total that silently assumes a zero or an average on ungraded work). Use completed work only.",
        "Panic when the answer exceeds 100% without reading the verdict. It means the target is gone, not that the course is — the calculator's maximum-possible figure shows the best grade still available.",
      ],
      faqs: [
        {
          q: "What if the calculator says I need more than 100%?",
          a: "Then the target is mathematically unreachable — even a perfect final cannot lift the course grade that high. The useful response is to re-aim: enter the next grade down as the target and see what it requires, and protect that.",
        },
        {
          q: "What if it says my grade is already secured?",
          a: "Your banked points already exceed the target, so even a zero on the final keeps you at or above it. That is real, but weigh it carefully: many courses also require a minimum exam score to pass regardless of the average.",
        },
        {
          q: "How accurate is my 'current grade'?",
          a: "Only as accurate as its inputs. If your portal's current grade includes ungraded categories treated as zero, it understates you; if it averages only submitted work, it matches this calculator's assumption. The Weighted Grade Calculator builds the figure from your syllabus directly.",
        },
        {
          q: "Can I use this for a target letter grade?",
          a: "Yes — convert the letter boundary to its percentage (an A often starts at 90 or 93 depending on the school) and use that as the target. If your school curves, treat the result as the uncurved requirement.",
        },
      ],
    },
  },
];

export function getCalculator(slug) {
  return CALCULATORS.find((c) => c.slug === slug) || null;
}

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

export function calculatorsInCategory(slug) {
  return CALCULATORS.filter((c) => c.category === slug);
}
