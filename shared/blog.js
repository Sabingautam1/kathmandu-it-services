// Blog posts – used by the React app and served by the API (/api/blog).
//
// Each post body is a list of blocks:
//   ["p", "Paragraph text"]
//   ["h2", "Section heading"]
//   ["h3", "Sub heading"]
//   ["ul", ["item", "item"]]      bullet list
//   ["ol", ["step", "step"]]      numbered list
//   ["callout", "Highlighted tip"]
//
// To add a post, copy one of the objects below and give it a unique slug.

export const blogCategories = ["Databases", "Web Development", "Security", "Business"];

export const posts = [
  {
    slug: "how-to-prepare-for-a-software-project",
    title: "How to Prepare for Your First Custom Software Project",
    excerpt:
      "A little preparation goes a long way. Here's what to think about before talking to a developer, so your project starts faster and stays on budget.",
    category: "Business",
    date: "2026-12-18",
    icon: "clipboard",
    body: [
      ["p", "Commissioning custom software for the first time can feel daunting. You know your business inside out, but you may not be sure what a developer needs from you, or how to avoid the scope creep and budget surprises you've heard about. The good news: a few hours of preparation makes the whole process smoother, faster and more predictable."],
      ["h2", "1. Start with the problem, not the features"],
      ["p", "It's tempting to arrive with a long list of features. A better starting point is the problem you're trying to solve and why it matters. \"Our team spends ten hours a week re-entering orders\" is far more useful than \"we need an order screen\", because it lets your developer suggest the simplest solution that removes the pain."],
      ["h2", "2. Map how work happens today"],
      ["p", "Walk through your current process step by step, ideally with the people who do the work. Note where information comes from, who touches it, what tools are used and where things go wrong. A rough sketch on paper or a whiteboard is perfect; it doesn't need to be pretty."],
      ["h2", "3. Gather examples of your real data"],
      ["p", "Spreadsheets, forms, invoices, reports and screenshots of existing tools are incredibly valuable. They show the information you actually work with, the edge cases that matter and the reports people rely on. Remove or anonymise any sensitive details before sharing."],
      ["h2", "4. Separate must-haves from nice-to-haves"],
      ["p", "Not everything needs to be in version one. Sort your wishlist into three groups:"],
      ["ul", [
        "Must have: the system is useless without it",
        "Should have: important, but you could launch without it",
        "Nice to have: valuable later, once the basics are working",
      ]],
      ["callout", "Launching a focused first version quickly, then improving it based on real use, almost always beats trying to build everything at once."],
      ["h2", "5. Think about who will use it"],
      ["p", "List the different types of users, such as staff, managers, customers and admins, and what each needs to do. This shapes everything from screen design to permissions, and it helps avoid building features nobody uses."],
      ["h2", "6. Have a realistic budget range in mind"],
      ["p", "You don't need an exact number, but sharing a range helps a developer recommend the right approach. A good partner will tell you honestly what's achievable within your budget and suggest how to phase the work if needed."],
      ["h2", "7. Decide who makes decisions"],
      ["p", "Projects move fastest when there's one clear point of contact who can answer questions, give feedback on demos and make decisions. Make sure that person has time set aside during the project."],
      ["h2", "Questions to ask a potential developer"],
      ["ol", [
        "How do you gather and confirm requirements?",
        "How often will we see progress, and how do we give feedback?",
        "Who owns the source code and data when the project is complete?",
        "How are hosting, backups and security handled?",
        "What support is available after launch, and how is it priced?",
      ]],
      ["p", "With this groundwork done, your first conversation with a developer becomes much more productive, and you'll get a more accurate proposal, timeline and estimate as a result."],
    ],
  },
  {
    slug: "signs-your-business-has-outgrown-spreadsheets",
    title: "7 Signs Your Business Has Outgrown Spreadsheets",
    excerpt:
      "Spreadsheets are a great place to start, but they quietly become a liability as you grow. Here's how to tell when it's time for a proper database system.",
    category: "Databases",
    date: "2026-12-10",
    icon: "database",
    body: [
      ["p", "Almost every business starts with spreadsheets. They're flexible, familiar and free, and for a while they're exactly the right tool. But as your team, customer list and order volume grow, the same spreadsheets that once saved you time start costing you hours, money and sometimes customers."],
      ["p", "The tricky part is that the change happens gradually. There's rarely a single moment where things break; instead, small frustrations pile up until they become \"just how things are\". Here are seven signs that you've reached that point."],
      ["h2", "1. Nobody is sure which version is correct"],
      ["p", "\"Customers_FINAL_v3_updated.xlsx\" is a warning sign. When files are emailed around or copied into different folders, you end up with several versions of the truth. A database keeps one authoritative record that everyone reads from and writes to, in real time."],
      ["h2", "2. Two people can't safely edit at the same time"],
      ["p", "Even with cloud spreadsheets, simultaneous edits to the same rows can overwrite each other without anyone noticing. Database systems are designed for many users working at once, with transactions that make sure each change is saved completely or not at all."],
      ["h2", "3. You spend hours every week copying data between sheets"],
      ["p", "If someone on your team re-types orders into an invoice sheet, then copies totals into a reporting sheet, you're paying for manual work that a system can do instantly and without typos. Related data, such as customers, orders and products, should be linked, not duplicated."],
      ["h2", "4. Mistakes are found weeks later, if at all"],
      ["p", "Spreadsheets will happily accept a date in the price column or a misspelt customer name. Databases enforce rules: required fields, valid formats, unique IDs and relationships between records. Bad data is rejected at the door instead of discovered at month-end."],
      ["h2", "5. Everyone can see (and change) everything"],
      ["p", "In most spreadsheets, sharing is all-or-nothing. A proper system gives each person access to exactly what they need: sales staff see their customers, managers see reports, and only admins can delete records. Every change can also be logged, so you know who did what and when."],
      ["h2", "6. The file is slow or keeps crashing"],
      ["p", "Spreadsheets struggle once you reach tens of thousands of rows or complex formulas. Databases are built to search, filter and summarise millions of records in milliseconds."],
      ["h2", "7. Reporting takes days instead of seconds"],
      ["p", "If producing a monthly report means exporting, pasting, cleaning and pivoting, your data isn't working for you. With a database behind a simple dashboard, the same report is always up to date and one click away."],
      ["callout", "Recognise three or more of these? It's usually cheaper to move to a proper system now than to keep patching spreadsheets for another year."],
      ["h2", "What moving to a database actually looks like"],
      ["p", "Moving off spreadsheets doesn't mean losing the flexibility you're used to. A well-designed management system typically includes:"],
      ["ul", [
        "A structured database designed around your real records: customers, orders, stock, staff or whatever matters to you",
        "Simple screens for adding and editing data, with validation built in",
        "Role-based logins so each person sees the right information",
        "Dashboards and exports for the reports you already rely on",
        "Automated backups so a deleted file is never a disaster",
      ]],
      ["p", "Best of all, your existing spreadsheet data can be cleaned and migrated across, so you start on day one with your full history in place."],
    ],
  },
  {
    slug: "custom-web-application-vs-off-the-shelf-software",
    title: "Custom Web Application vs Off-the-Shelf Software: How to Choose",
    excerpt:
      "Should you buy an existing product or build something tailored to your business? A practical framework for making the right call.",
    category: "Web Development",
    date: "2026-11-19",
    icon: "code",
    body: [
      ["p", "When a business needs new software, the first big decision is whether to buy an existing product or build a custom web application. Both are valid choices, and the right answer depends far more on your situation than on the technology itself."],
      ["h2", "When off-the-shelf software is the right choice"],
      ["p", "Ready-made products work well when your needs are common and your processes are standard. Accounting, email, payroll and basic CRM are good examples: thousands of businesses do these things the same way, so mature products already exist."],
      ["ul", [
        "You need something running this week, not next quarter",
        "Your process closely matches how the product expects you to work",
        "The monthly subscription stays affordable as your team grows",
        "You don't need deep integration with your other systems",
      ]],
      ["h2", "When a custom web application makes more sense"],
      ["p", "Custom software shines when the way you work is part of what makes your business different, or when you're forcing several tools together to get the job done."],
      ["ul", [
        "You're paying for multiple tools and still filling gaps with spreadsheets",
        "Your workflow is unique and off-the-shelf products force awkward workarounds",
        "Per-user subscription fees are growing faster than your revenue",
        "You need your systems to share data automatically",
        "You want to own your software and data rather than rent them",
      ]],
      ["h2", "Look at the total cost, not the sticker price"],
      ["p", "Subscription software looks cheaper up front, but costs compound: per-user pricing, premium tiers for essential features, add-ons, and the staff time spent on workarounds. A custom system has a higher initial cost but often a lower cost of ownership over three to five years, especially for growing teams."],
      ["callout", "A useful exercise: add up every software subscription and the hours your team spends on manual workarounds each month. That number is often the real budget for a better solution."],
      ["h2", "The hybrid approach"],
      ["p", "It's rarely all-or-nothing. Many businesses keep proven off-the-shelf tools for standard tasks (like accounting) and build a custom application for their core operations, connected through APIs so data flows between them automatically. You get the reliability of established products and the fit of custom software where it matters most."],
      ["h2", "Questions to ask before deciding"],
      ["ol", [
        "Which tasks take the most manual effort today?",
        "How closely do existing products match the way we actually work?",
        "What will this cost per year as our team doubles?",
        "Which other systems does this need to connect to?",
        "How important is it that we own the software and the data?",
      ]],
      ["p", "If your answers point towards a unique workflow, growing costs or lots of integration, a custom web application is usually worth exploring. A short discovery conversation can map your requirements and give you a clear estimate before you commit to anything."],
    ],
  },
  {
    slug: "how-to-plan-a-data-migration",
    title: "How to Plan a Data Migration Without Losing a Single Record",
    excerpt:
      "Moving from spreadsheets or an old system to a new database? Follow this step-by-step approach to keep your data accurate and your business running.",
    category: "Databases",
    date: "2026-10-22",
    icon: "refresh",
    body: [
      ["p", "Data migration, moving information from an old system into a new one, is one of the most important parts of any software project. Your data is your history: customers, transactions, stock levels and years of decisions. Done carefully, migration is uneventful. Done in a rush, it can leave you with duplicates, missing records and a team that doesn't trust the new system."],
      ["p", "Here's the process we recommend for a smooth, low-risk migration."],
      ["h2", "Step 1: Take an inventory of your data"],
      ["p", "Before moving anything, list every source: spreadsheets, old databases, accounting exports and even paper records. For each one, note who owns it, how often it changes and how important it is. You'll often discover data living in places nobody remembered."],
      ["h2", "Step 2: Clean before you move"],
      ["p", "Migration is the perfect opportunity to fix long-standing problems. Common issues include:"],
      ["ul", [
        "Duplicate customers with slightly different spellings",
        "Inconsistent formats for dates, phone numbers and addresses",
        "Required information that's missing or stored in notes fields",
        "Records that are no longer needed at all",
      ]],
      ["callout", "Never migrate bad data and promise to \"clean it up later\". Later rarely comes, and the new system inherits the old problems."],
      ["h2", "Step 3: Map old fields to the new structure"],
      ["p", "Create a simple mapping document showing where each old column goes in the new database, and how values are transformed along the way. For example, a single \"Name\" column might be split into first and last name, or free-text categories converted into a fixed list."],
      ["h2", "Step 4: Do a test migration"],
      ["p", "Run the full migration into a test copy of the new system first. Then check it thoroughly:"],
      ["ul", [
        "Do record counts match between old and new?",
        "Do totals, such as outstanding balances or stock quantities, add up?",
        "Can staff find and verify a sample of familiar records?",
      ]],
      ["p", "Expect to repeat this step a few times. Each round uncovers edge cases that are easy to fix in testing and painful to fix in production."],
      ["h2", "Step 5: Plan the cut-over"],
      ["p", "Choose a quiet period, such as a weekend or end of month, and agree on a short freeze where the old system is read-only. Run the final migration, verify the key numbers, and switch everyone over together. Keep the old system available in read-only mode for a while, just in case."],
      ["h2", "Step 6: Back up everything, twice"],
      ["p", "Before the final migration, take complete backups of every source and store them somewhere safe. After go-live, make sure automated backups of the new database are running and that you've actually tested restoring one."],
      ["h2", "The result"],
      ["p", "A well-planned migration means your team opens the new system on day one and finds everything they expect, only cleaner, faster and easier to use. That first impression makes a huge difference to how quickly people adopt the new way of working."],
    ],
  },
  {
    slug: "database-security-basics-for-small-business",
    title: "Database Security Basics Every Small Business Should Know",
    excerpt:
      "You don't need an enterprise budget to protect your data. These practical measures cover the most common risks for small and medium businesses.",
    category: "Security",
    date: "2026-09-18",
    icon: "lock",
    body: [
      ["p", "Customer details, financial records and business data are some of the most valuable things you own, and some of the most attractive to attackers. The good news is that most data incidents aren't caused by sophisticated hackers; they come from simple, preventable gaps. Here are the essentials every business should have in place."],
      ["h2", "1. Give people only the access they need"],
      ["p", "This is called the principle of least privilege. Staff should be able to see and change only the data their role requires. A receptionist doesn't need to export the full customer list, and very few people should be able to delete records. Role-based access control makes this easy to manage as your team changes."],
      ["h2", "2. Use strong authentication"],
      ["ul", [
        "Require strong, unique passwords and store them using modern hashing, never in plain text",
        "Turn on multi-factor authentication for admin accounts at a minimum",
        "Remove accounts promptly when staff leave",
      ]],
      ["h2", "3. Encrypt data in transit and at rest"],
      ["p", "All connections to your application should use HTTPS, so data can't be read as it travels across the internet. Sensitive information stored in the database, and especially in backups, should be encrypted too, so a stolen file is useless without the keys."],
      ["h2", "4. Protect against common attacks"],
      ["p", "Many breaches exploit well-known weaknesses such as SQL injection, where an attacker sneaks database commands into a form field. Using parameterised queries, validating every input on the server and keeping frameworks up to date closes off the majority of these risks. The OWASP Top 10 is a good reference for the most common web application vulnerabilities."],
      ["callout", "Security isn't a one-off task. Regular updates and patches matter just as much as how the system was originally built."],
      ["h2", "5. Back up automatically and test your restores"],
      ["p", "Backups protect you from much more than attacks: accidental deletions, hardware failures and ransomware all become recoverable. Follow the 3-2-1 rule: keep three copies of your data, on two different types of storage, with one copy off-site. Then test restoring a backup regularly. A backup you've never restored is only a hope."],
      ["h2", "6. Keep an audit trail"],
      ["p", "Logging who viewed, changed or deleted important records helps you spot unusual activity early and investigate quickly if something goes wrong. It's also increasingly expected under privacy regulations."],
      ["h2", "7. Know your obligations"],
      ["p", "Depending on where you operate and what data you hold, privacy laws may set requirements for how personal information is collected, stored and disclosed, including what to do if a breach occurs. In Australia, for example, the Privacy Act and the Notifiable Data Breaches scheme apply to many businesses. It's worth understanding which rules apply to you."],
      ["h2", "A quick checklist"],
      ["ol", [
        "Role-based access with least privilege",
        "Strong passwords and multi-factor authentication",
        "HTTPS everywhere and encrypted backups",
        "Server-side validation and parameterised queries",
        "Regular updates and security patches",
        "Automated, tested backups following the 3-2-1 rule",
        "Audit logs for sensitive actions",
      ]],
      ["p", "If you're unsure how your current system measures up, a short security review can identify the biggest risks and the most cost-effective fixes."],
    ],
  },
];

/** Estimated reading time in minutes (≈200 words per minute). */
export function readingTime(post) {
  const words = post.body
    .flatMap(([, content]) => (Array.isArray(content) ? content : [content]))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

/** "2026-12-10" → "10 Dec 2026" */
export function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
