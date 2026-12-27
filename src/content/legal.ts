import { maintenance } from "@/content/pricing";
import { site } from "@/content/site";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  points?: string[];
};

export type LegalPage = {
  title: string;
  metaTitle: string;
  metaDescription: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

// Keep this true to what the site really does. If you add a new tool, form field or tracker,
// update the Privacy page in the same change.
export const privacyPage: LegalPage = {
  title: "Privacy",
  metaTitle: "Privacy — Coddify",
  metaDescription:
    "What Coddify collects when you visit coddify.in or send an enquiry, why, who handles it, and how to have it deleted.",
  updated: "28 December 2026",
  intro:
    "This page explains what we collect when you visit coddify.in or send us an enquiry, and what we do with it. In short: we use your details to reply to you, and we don't sell them or use them for advertising.",
  sections: [
    {
      title: "What you send us",
      paragraphs: [
        "When you fill in the enquiry form, we receive your name, business name, phone number, email, business type and message. If you email us or message us on WhatsApp, we receive whatever you choose to share, along with your email address or number.",
        "We use these details to reply, prepare your quote and, if you go ahead, to build and support your website. When you send the form, you agree to us using them this way.",
      ],
    },
    {
      title: "What we count when you visit",
      paragraphs: [
        "We count visits so we know which pages are useful. We don't use cookies, advertising trackers or tools that follow you across other websites.",
      ],
      points: [
        "For each page we keep daily totals only: how many times it was opened, and the kind of place visitors came from, such as Google or Instagram.",
        "We count how often our WhatsApp button is tapped. We only see who you are if you then send us a message.",
        "Your browser remembers where your visit started until you close the tab. If you send an enquiry, that is saved with it: how you found us and the first page you opened.",
        "Our hosting company processes technical details such as your IP address to deliver the site and keep it secure. We don't add them to our visit counts.",
      ],
    },
    {
      title: "Who handles your details",
      paragraphs: [
        "Only the Coddify team uses your enquiry. These companies store or process it for us so the site can work:",
      ],
      points: [
        "Supabase stores enquiries in a database in Mumbai.",
        "Vercel hosts the website.",
        "Resend delivers the emails sent when you submit the form.",
        "Google provides our email inbox and stores backup copies.",
        "WhatsApp carries your messages if you choose to chat with us there.",
      ],
    },
    {
      title: "Where it is processed",
      paragraphs: [
        "Some of these companies work from outside India, so your details may be processed in other countries. We may also share details if the law requires it.",
      ],
    },
    {
      title: "How we protect it",
      paragraphs: [
        "The site uses an encrypted connection, and only the Coddify team can open the enquiries. No system is perfectly secure, so if something happens that puts your details at risk, we'll tell you and the authorities as the law requires.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep your enquiry while we're discussing your project and, if you become a client, for as long as we work together. After that we keep only what we need for our records, such as invoices.",
        "You can ask us to delete your enquiry sooner, and we'll remove it from our database and inbox. Copies in our backups are removed as newer backups replace them, usually within about two weeks.",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        `Email ${site.contactEmail} to see the details we hold about you, correct them, have them deleted, or withdraw your permission to use them. You can also name someone to do this for you if you no longer can. We'll reply within 30 days, and may first check that the request is really from you.`,
        "Withdrawing your permission doesn't undo what we did before you asked, and we can't prepare a quote without a way to reach you.",
        "If you have a complaint, please write to us first so we can put it right. You can also raise it with the Data Protection Board of India under the Digital Personal Data Protection Act, 2023.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "Our services are for businesses, and the form is meant for adults. If you think a child has sent us their details, tell us and we'll delete them.",
      ],
    },
    {
      title: "Changes to this page",
      paragraphs: [
        "If we change how we handle your details, we'll update this page and the date at the top.",
      ],
    },
  ],
};

export const termsPage: LegalPage = {
  title: "Terms",
  metaTitle: "Terms — Coddify",
  metaDescription:
    "How working with Coddify works: quotes, delivery in 7–10 days, revisions, paying at the end, free maintenance and who owns the website.",
  updated: "28 December 2026",
  intro:
    "These terms apply when you use coddify.in or hire Coddify to build a website. If your written quote says something different, the quote applies.",
  sections: [
    {
      title: "Your quote",
      paragraphs: [
        "The packages on this site show what is usually included and what it costs. Before we start, we send you a quote with the pages, features and price for your project. Prices are in Indian rupees, and GST is extra where it applies.",
        "Work starts once you accept the quote, and accepting it means you agree to these terms. An email or WhatsApp message saying yes is enough.",
      ],
    },
    {
      title: "What we need from you",
      points: [
        "Your requirements and a few websites you like.",
        "Your logo, photos and text. Please send only material you own or have permission to use.",
        "Your feedback during the review, and access to your domain when it's time to connect it.",
      ],
    },
    {
      title: "Delivery",
      paragraphs: [
        "Most websites are ready for your review in 7–10 days, counted from the day we have your requirements and reference sites. Custom projects get their own timeline in the quote.",
        "If we're waiting for content or feedback from you, the delivery date moves by the same time. If something on our side causes a delay, we'll tell you early and give you a new date.",
      ],
    },
    {
      title: "Changes during review",
      paragraphs: [
        "You can ask for changes until you're happy with the website. This covers everything in your quote. New pages or features that weren't in the quote are priced separately, and we'll agree the cost with you before building them.",
      ],
    },
    {
      title: "Payment",
      paragraphs: [
        "There is no advance and no deposit. You pay after you've checked the finished website, confirmed you're happy with it, and we've handed it over. Payment is then due on the invoice we send you.",
      ],
    },
    {
      title: "If you change your mind",
      paragraphs: [
        "You can stop at any time before you approve the website, and you owe us nothing for our work. In that case the design and code stay with us, you don't use them, and we take the review copy offline and return or delete the material you sent.",
      ],
    },
    {
      title: "Costs from other companies",
      paragraphs: [
        "Domain names, paid hosting plans, payment gateway charges and similar services are billed by the companies that provide them. You pay these directly unless your quote says they're included. We'll tell you about any such cost before you commit to it.",
      ],
    },
    {
      title: "Who owns the website",
      paragraphs: [
        "Once you've paid in full, the website we built for you is yours, including its design and code. Until then it stays ours. The logo, photos and text you give us are always yours. Open-source software and other companies' services used in it stay under their own licences.",
        "We may show the finished website on our Our work page. If you'd rather we didn't, tell us and we'll leave it out.",
      ],
    },
    {
      title: "Free maintenance",
      paragraphs: [
        "For 12 months after launch, we fix bugs in the features we built at no cost. New features, changes made by someone else, and problems at other companies, such as your domain or hosting provider, aren't covered.",
        `After the first year you can continue maintenance for ₹${maintenance.renewalPrice}/${maintenance.renewalPeriod}, paid upfront. It's optional, and your website keeps working if you don't renew.`,
      ],
    },
    {
      title: "Your private information",
      paragraphs: [
        "We use the logins and business information you share only to build and support your website, and we don't pass them on to anyone who doesn't need them for that work. Our Privacy page explains how we handle personal details.",
      ],
    },
    {
      title: "Our responsibility",
      paragraphs: [
        "We build and test your website with care, but we can't promise that it will never have a fault, or that it will reach a certain Google ranking or number of sales. If something we did causes you a loss, the most we're responsible for is the amount you paid us for that project. Nothing here limits rights that the law doesn't allow us to limit.",
      ],
    },
    {
      title: "Law and disputes",
      paragraphs: [
        `If something goes wrong, write to ${site.contactEmail} and we'll try to settle it with you directly. These terms follow the laws of India, and Indian courts decide any dispute we can't settle.`,
      ],
    },
    {
      title: "Changes to these terms",
      paragraphs: [
        "We may update this page, and the date at the top shows when. A change doesn't affect a quote you've already accepted.",
      ],
    },
  ],
};
