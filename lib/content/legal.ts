/**
 * Privacy Policy and Terms & Conditions content, transcribed from the designs.
 * Have it reviewed by a legal professional before launch.
 *
 * Text supports **bold** emphasis. Each document is a list of sections made of blocks.
 */

/** Business and legal-contact details shared by both documents. Update once, both pages change. */
export const legalEntity = {
  name: "IRVAA AI",
  website: "https://irvaa.in/",
  email: "irvaa.info@gmail.com",
  phone: "+91 8866106012",
  phoneHref: "+918866106012",
  location: "Surat, Gujarat, India",
  grievanceOfficer: "Rajesh Patel",
  registrationStatus: "Private Limited company registration is currently in progress.",
  effectiveDate: "5 November 2026",
  lastUpdated: "5 November 2026",
} as const;

export type DetailRow = { label: string; value: string; href?: string };

export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  /** Label/value rows; `boxed` renders them in the light-blue information panel. */
  | { type: "details"; rows: DetailRow[]; boxed?: boolean }
  | { type: "notice"; label: string; text: string };

export type LegalDocument = {
  badge: string;
  /** Title split so the second part can be highlighted. */
  title: [lead: string, highlight: string];
  description: string;
  sections: { heading: string; blocks: LegalBlock[] }[];
};

const e = legalEntity;
const p = (text: string): LegalBlock => ({ type: "paragraph", text });
const h = (text: string): LegalBlock => ({ type: "subheading", text });
const ul = (...items: string[]): LegalBlock => ({ type: "list", items });
const ol = (...items: string[]): LegalBlock => ({ type: "list", items, ordered: true });

const websiteRow: DetailRow = { label: "Website", value: e.website, href: e.website };
const phoneRow = (label: string): DetailRow => ({ label, value: e.phone, href: `tel:${e.phoneHref}` });
const emailRow = (label: string): DetailRow => ({ label, value: e.email, href: `mailto:${e.email}` });

/* ------------------------------------------------------------------------- */

export const privacyPolicy: LegalDocument = {
  badge: "Compliance & Trust",
  title: ["Privacy", "Policy"],
  description:
    "This Privacy Policy explains how IRVAA AI collects, uses, processes, stores, shares and protects information across our AI-powered e-commerce platform and services.",
  sections: [
    {
      heading: "Introduction",
      blocks: [
        p("Welcome to IRVAA AI (“IRVAA”, “we”, “our”, or “us”)."),
        p(
          "IRVAA AI is an AI-powered e-commerce SaaS (Software as a Service) platform designed to help sellers manage and operate their online businesses through AI-powered tools, automation, analytics, marketplace integrations and business management features.",
        ),
        p(
          "This Privacy Policy explains how we collect, use, process, store, share and protect information when you access or use our website, platform, applications and related services.",
        ),
        p("Our services are currently intended for users and businesses operating in India."),
        p("By accessing or using IRVAA AI, you acknowledge that you have read this Privacy Policy."),
      ],
    },
    {
      heading: "Business Information",
      blocks: [
        {
          type: "details",
          boxed: true,
          rows: [
            { label: "Business Name", value: e.name },
            { label: "Business Registration Status", value: e.registrationStatus },
            { label: "Business Location", value: e.location },
            websiteRow,
            emailRow("Privacy Contact Email"),
            phoneRow("Contact Number"),
            { label: "Grievance Officer", value: e.grievanceOfficer },
          ],
        },
        p("The registered legal entity name, CIN and complete registered office address will be updated here after the applicable registration process is completed."),
      ],
    },
    {
      heading: "Information We Collect",
      blocks: [
        p("Depending on the services and features you use, we may collect the following categories of information."),
        h("3.1 Seller and Account Information"),
        ul(
          "Seller or business name",
          "Owner or authorised user’s name",
          "Email address and mobile number",
          "Business address and business details",
          "Login credentials and authentication-related information",
          "Account preferences, subscription and plan information",
        ),
        h("3.2 Marketplace Information"),
        p("When you connect a marketplace account, we may access information permitted by your authorisation and the relevant marketplace APIs or integrations, including:"),
        ul(
          "Marketplace seller account identifiers",
          "Store and seller profile information",
          "Marketplace connection and authorisation details",
          "Listing and product information",
          "Orders, fulfilment and shipping information",
          "Returns, refunds and account health information",
          "Marketplace reports and performance information",
        ),
        h("3.3 Product and Business Information"),
        ul(
          "Product names, descriptions and SKUs",
          "Product images and attributes",
          "Inventory and stock information",
          "Pricing, cost and profit-related information",
          "Competitor and market research information",
          "Business performance and sales analytics",
        ),
        h("3.4 Customer and Order Information"),
        p("Where required for the services you use, we may process customer-related information received through authorised marketplace integrations, including:"),
        ul("Customer names", "Delivery and billing addresses", "Contact information", "Order details", "Shipping and fulfilment details", "Return and refund-related information"),
        p("Sellers are responsible for ensuring that they have the necessary rights and lawful authority to provide or connect customer information to IRVAA AI."),
        h("3.5 Financial Information"),
        p("We may process business-related financial information such as:"),
        ul(
          "Product costs and selling prices",
          "Marketplace fees and commissions",
          "Sales and settlement reports",
          "Refund and expense information",
          "GST and tax-related business records",
          "Profit and loss calculations",
        ),
        p("We do not intend to collect payment card details directly unless a specific payment feature requires it through an authorised payment service provider."),
        h("3.6 AI Conversations and Instructions"),
        p("We may collect and process:"),
        ul(
          "Prompts and instructions submitted to AI tools",
          "Conversations with the IRVAA AI assistant",
          "Files, text, product information and other content submitted by users",
          "AI-generated responses and recommendations",
          "Task history, execution records and feedback",
        ),
        p("Please avoid submitting unnecessary sensitive personal information through AI conversations."),
        h("3.7 Technical and Usage Information"),
        p("We may collect technical information such as:"),
        ul(
          "IP address",
          "Browser and device information",
          "Operating system",
          "Login and access timestamps",
          "Platform usage and interaction data",
          "Error reports, diagnostic information and security logs",
        ),
      ],
    },
    {
      heading: "How We Use Your Information",
      blocks: [
        p("We may use collected information for the following purposes:"),
        ol(
          "Creating and managing seller accounts.",
          "Providing access to IRVAA AI services and dashboards.",
          "Connecting authorised marketplace accounts.",
          "Managing products, listings, inventory and orders.",
          "Generating AI-powered product content and recommendations.",
          "Providing competitor research and market insights.",
          "Analysing sales, settlements, expenses and profitability.",
          "Supporting advertising, business analytics and reporting features.",
          "Operating AI agents and automated workflows.",
          "Providing customer support and responding to queries.",
          "Managing subscriptions, billing and service usage.",
          "Detecting fraud, misuse, unauthorised access and security threats.",
          "Improving platform performance, reliability and user experience.",
          "Meeting applicable legal and regulatory requirements.",
        ),
        p("We aim to use information only for purposes relevant to providing, maintaining, securing and improving our services, subject to applicable law."),
      ],
    },
    {
      heading: "Artificial Intelligence and Third-Party AI Providers",
      blocks: [
        p("IRVAA AI uses artificial intelligence technologies to provide automated assistance, analysis, recommendations, content generation and other e-commerce management features."),
        p("Depending on the feature, information submitted to AI services may be processed by third-party AI providers, including:"),
        ul("OpenAI", "Google Gemini", "Anthropic Claude"),
        p("Information sent to these providers may include prompts, product descriptions, business data, marketplace information or other content needed to perform the requested task."),
        p("We use these providers to support AI-powered features. Their processing of information may also be governed by their respective privacy policies, service terms and data-processing arrangements."),
        p(
          "AI-generated content, recommendations, product descriptions, pricing suggestions and business insights may not always be accurate or complete. Users should review important outputs before relying on them.",
        ),
        p("We do not guarantee that AI-generated information will always be error-free or suitable for every business decision."),
        p("We may update or change AI service providers as our platform develops. Material changes will be reflected in this Privacy Policy or communicated where required by applicable law."),
      ],
    },
    {
      heading: "Marketplace Integrations and Authorised Access",
      blocks: [
        p("IRVAA AI may integrate with third-party e-commerce marketplaces and service providers, including Amazon, Flipkart, Meesho, Myntra, AJIO and other platforms as integrations become available."),
        p("When you connect a marketplace account:"),
        ul(
          "You authorise the relevant access through the available connection method.",
          "We may retrieve or process information permitted by the marketplace and your authorisation.",
          "Access may depend on marketplace API permissions, approval and availability.",
          "We do not claim ownership of your marketplace account or marketplace data.",
          "Your use of each marketplace remains subject to that marketplace’s own terms, policies and rules.",
        ),
        p("We do not guarantee uninterrupted access to any third-party marketplace integration. Marketplaces may change their APIs, permissions, policies or technical requirements at any time."),
      ],
    },
    {
      heading: "Browser Automation and Automated Actions",
      blocks: [
        p("Some IRVAA AI features may use browser automation or other authorised automation methods to perform tasks on your behalf."),
        p("Depending on the feature, these tasks may include viewing marketplace information, assisting with listing management, retrieving reports or performing other seller-authorised operations."),
        p("You are responsible for:"),
        ul(
          "Providing valid authorisation for connected accounts.",
          "Reviewing important AI-generated recommendations and results.",
          "Approving actions wherever an approval step or configured approval control is required.",
          "Ensuring that automated activities comply with applicable marketplace policies and laws.",
        ),
        p(
          "Automation may be affected by website changes, security checks, login sessions, technical errors or marketplace restrictions. We do not guarantee that every automated task will complete successfully.",
        ),
      ],
    },
    {
      heading: "Sharing of Information",
      blocks: [
        p("We do not sell users’ personal information as a business model."),
        p("We may share or make information available to the following categories of recipients where necessary."),
        h("8.1 Service Providers"),
        p("Cloud hosting providers, database providers, analytics services, payment service providers, AI providers and technical infrastructure partners that help operate IRVAA AI."),
        h("8.2 Marketplace Platforms"),
        p("Third-party marketplaces with which you choose to connect your seller account."),
        h("8.3 Professional and Legal Advisers"),
        p("Lawyers, accountants, auditors and other professional advisers where reasonably necessary."),
        h("8.4 Legal and Regulatory Authorities"),
        p("Government authorities, courts, regulators or law enforcement agencies where disclosure is required or permitted by applicable law."),
        h("8.5 Business Transfers"),
        p("Information may be transferred as part of a merger, restructuring, acquisition or sale of business assets, subject to applicable legal requirements and appropriate safeguards."),
        p("We aim to ensure that service providers process information only for authorised purposes and under appropriate contractual or other safeguards."),
      ],
    },
    {
      heading: "Data Storage and Processing Location",
      blocks: [
        p("IRVAA AI primarily serves users and businesses in India."),
        p(
          "Information may be stored or processed using cloud infrastructure and third-party service providers. Depending on the provider’s infrastructure and service configuration, information may be processed or stored outside India.",
        ),
        p("Where information is processed outside India, we will take steps required by applicable Indian law and relevant contractual arrangements."),
        p("We do not claim that all information is stored exclusively on servers located in India unless this is specifically confirmed for the relevant service."),
      ],
    },
    {
      heading: "Data Security",
      blocks: [
        p("We take reasonable steps intended to protect information against unauthorised access, disclosure, alteration, loss or misuse."),
        p("Depending on the system and feature, safeguards may include:"),
        ul(
          "Access controls and authentication measures",
          "Secure communication methods",
          "Database and infrastructure protections",
          "Monitoring and security logging",
          "Restricted access to operational systems",
          "Backup and recovery procedures",
        ),
        p(
          "No website, application, network or storage system can be guaranteed to be completely secure. Users should protect their login credentials and notify us promptly if they suspect unauthorised access to their account.",
        ),
      ],
    },
    {
      heading: "Data Retention and Deletion",
      blocks: [
        p("We retain information for as long as reasonably necessary to:"),
        ul(
          "Provide the requested services.",
          "Maintain user accounts and business records.",
          "Meet legal, tax and accounting obligations.",
          "Resolve disputes and enforce applicable agreements.",
          "Maintain security and prevent fraud or misuse.",
        ),
        p("If you request account deletion or close your account, we will take reasonable steps to delete or anonymise associated information, subject to applicable legal requirements."),
        p("Certain information may need to be retained after account deletion where required for tax, accounting, legal, security, audit, dispute-resolution or regulatory purposes."),
        p("Information held in backups may remain for a limited period until the applicable backup retention cycle is completed."),
      ],
    },
    {
      heading: "Your Privacy Rights and Requests",
      blocks: [
        p("Subject to applicable law, you may contact us to request:"),
        ul(
          "Information about personal data associated with your account.",
          "Correction of inaccurate or incomplete information.",
          "Deletion of information where legally permitted.",
          "Withdrawal of consent where processing is based on consent.",
          "Assistance with privacy-related concerns or complaints.",
        ),
        p("We may need to verify your identity and authority before acting on a request."),
        p("Some information may not be deleted immediately if we are legally required or otherwise permitted to retain it."),
        p("You can submit privacy requests at:"),
        { type: "details", rows: [emailRow("Email")] },
      ],
    },
    {
      heading: "Cookies and Similar Technologies",
      blocks: [
        p("Our website and platform may use cookies, session identifiers and similar technologies to:"),
        ul("Maintain login sessions.", "Remember user preferences.", "Improve platform functionality.", "Understand website usage.", "Support security and performance monitoring."),
        p("You may be able to control cookies through your browser settings. Disabling certain cookies may affect the availability or functionality of some services."),
      ],
    },
    {
      heading: "Children’s Privacy",
      blocks: [
        p("IRVAA AI is a business-oriented platform intended for sellers, business owners and authorised business users."),
        p("Our services are not intended for children. We do not knowingly seek to collect personal information directly from children through our services."),
        p("If you believe that a child has provided personal information to us, please contact us so that we can review the matter and take appropriate steps as required by law."),
      ],
    },
    {
      heading: "Data Breach and Security Incidents",
      blocks: [
        p("If we become aware of a security incident involving personal information, we will assess the incident and take reasonable steps to contain, investigate and address it."),
        p("Where notification is required by applicable law, we will provide the required notifications to the relevant individuals or authorities within the applicable timelines."),
      ],
    },
    {
      heading: "Communication and Service Notifications",
      blocks: [
        p("We may send service-related communications such as:"),
        ul(
          "Account verification messages",
          "Login and security notifications",
          "Marketplace connection updates",
          "Subscription and billing notifications",
          "Important platform updates",
          "Support and operational messages",
        ),
        p(
          "Where required, we will obtain appropriate consent for promotional or marketing communications. You may opt out of promotional communications where applicable, but essential service and security notifications may still be sent.",
        ),
      ],
    },
    {
      heading: "Third-Party Websites and Services",
      blocks: [
        p("IRVAA AI may contain links to or integrations with third-party websites, applications and services."),
        p("These services operate independently and may have their own privacy policies, terms and security practices."),
        p("We encourage users to review the privacy policies of third-party providers before sharing information with them."),
        p("IRVAA AI does not control the independent privacy practices of third-party websites or services."),
      ],
    },
    {
      heading: "Changes to This Privacy Policy",
      blocks: [
        p("We may update this Privacy Policy from time to time to reflect changes in our platform, business operations, technology, third-party integrations or applicable laws."),
        p("The revised version will be published on this page with an updated “Last Updated” date."),
        p("Where fresh notice or consent is legally required, we will take the required steps."),
      ],
    },
    {
      heading: "Governing Law and Jurisdiction",
      blocks: [
        p("This Privacy Policy is governed by the applicable laws of India."),
        p(
          "Subject to applicable statutory rights and mandatory legal requirements, disputes relating to this Privacy Policy shall be subject to the jurisdiction of courts legally competent to hear the matter in Surat, Gujarat, India.",
        ),
        p("Nothing in this section limits any rights or remedies that cannot legally be restricted."),
      ],
    },
    {
      heading: "Contact Us and Grievance Redressal",
      blocks: [
        p("For privacy-related questions, requests, complaints or concerns, you may contact:"),
        {
          type: "details",
          boxed: true,
          rows: [
            { label: "Business Name", value: e.name },
            { label: "Grievance Officer", value: e.grievanceOfficer },
            emailRow("Privacy Email"),
            phoneRow("Contact Number"),
            { label: "Business Location", value: e.location },
            websiteRow,
          ],
        },
        p("Please include your name, registered email address and a brief description of your request or complaint so that we can review it."),
        p("We will endeavour to acknowledge and address privacy-related requests within the timelines required by applicable law."),
      ],
    },
  ],
};

/* ------------------------------------------------------------------------- */

export const termsOfService: LegalDocument = {
  badge: "Commercial Terms & Policies",
  title: ["Terms &", "Conditions"],
  description:
    "These Terms and Conditions govern your access to and use of the IRVAA AI website, platform, software, AI-powered tools, integrations, and related services.",
  sections: [
    {
      heading: "Introduction",
      blocks: [
        p("Welcome to IRVAA AI. These Terms and Conditions (“Terms”) govern your access to and use of the IRVAA AI website, platform, software, AI-powered tools, integrations, and related services."),
        p("By registering for an account, accessing the platform, purchasing a subscription, or using any IRVAA AI service, you agree to these Terms."),
        p("If you do not agree with these Terms, you must not access or use the platform."),
      ],
    },
    {
      heading: "Business Information",
      blocks: [
        p("IRVAA AI is an AI-powered e-commerce management platform operating from Surat, Gujarat, India."),
        p(
          "The business registration process for the proposed Private Limited company is currently in progress. Until incorporation is completed, these Terms refer to the service and business as “IRVAA AI” and do not represent that the proposed company has already been incorporated.",
        ),
        { type: "details", boxed: true, rows: [websiteRow, emailRow("Email"), phoneRow("Phone"), { label: "Business Location", value: e.location }] },
      ],
    },
    {
      heading: "Eligibility and User Account",
      blocks: [
        p("You must provide accurate and complete information when creating an IRVAA AI account."),
        p(
          "You are responsible for maintaining the confidentiality of your login credentials, keeping your account information accurate and updated, all activities performed through your account, and informing IRVAA AI if you suspect unauthorised account access.",
        ),
        p("You must be legally capable of entering into a binding agreement under applicable law to use paid services."),
        p("IRVAA AI may restrict or suspend accounts where information is false, misleading, or used in violation of these Terms."),
      ],
    },
    {
      heading: "Description of Services",
      blocks: [
        p("IRVAA AI provides AI-powered tools and services intended to help e-commerce sellers manage and improve their online business operations."),
        p("Depending on the subscription plan and available integrations, services may include:"),
        ul(
          "Product and marketplace research.",
          "Product listing creation and optimisation.",
          "Inventory and order management.",
          "Sales and business analytics.",
          "Competitor research.",
          "AI-generated product content and recommendations.",
          "Customer support assistance.",
          "Advertising and marketing assistance.",
          "Marketplace account data analysis.",
          "Browser-based automation and task execution.",
          "AI agents and workflow management.",
          "Other e-commerce management features introduced from time to time.",
        ),
        p("Features, usage limits, integrations, and AI credit allocations may differ between subscription plans."),
      ],
    },
    {
      heading: "Marketplace Integrations",
      blocks: [
        p("IRVAA AI may support integrations with third-party marketplaces and services, including Amazon, Flipkart, Meesho, Myntra, AJIO, and other platforms as integrations become available."),
        p(
          "Marketplace integrations may depend on availability of official APIs, marketplace approval and permissions, seller account eligibility, third-party technical requirements, and marketplace policies and restrictions.",
        ),
        p("IRVAA AI does not guarantee that every marketplace integration or feature will always be available."),
        p("You authorise IRVAA AI to access and process the marketplace information and permissions that you specifically connect or provide, subject to the applicable integration requirements."),
      ],
    },
    {
      heading: "Seller Account and Marketplace Compliance",
      blocks: [
        p(
          "You are solely responsible for ensuring that your marketplace accounts, products, listings, advertisements, pricing, claims, documents, and business activities comply with the relevant marketplace policies and applicable laws.",
        ),
        p("IRVAA AI provides tools and assistance. It does not replace your responsibility to understand and follow marketplace rules."),
        p(
          "You must not use IRVAA AI to create misleading product listings, publish false product information, manipulate reviews or ratings, violate marketplace restrictions, engage in fraudulent orders or transactions, or perform activities prohibited by applicable marketplace policies.",
        ),
      ],
    },
    {
      heading: "AI Services and Automated Results",
      blocks: [
        p("IRVAA AI may use third-party AI technologies, including OpenAI, Google Gemini, and Anthropic Claude."),
        p("AI-generated results may include product descriptions, recommendations, research, analysis, messages, reports, pricing suggestions, and other business-related content."),
        p("AI-generated information may be incomplete, inaccurate, outdated, or unsuitable for a particular business situation."),
        p("You are responsible for reviewing and approving AI-generated content before using, publishing, or acting upon it."),
        p("IRVAA AI does not guarantee that AI-generated recommendations will result in increased sales, improved rankings, higher profits, or any particular business outcome."),
      ],
    },
    {
      heading: "Browser Automation and Marketplace Actions",
      blocks: [
        p("Certain IRVAA AI features may use browser automation or other authorised technical methods to perform tasks on your behalf."),
        p("Depending on the feature and permissions granted, these tasks may include viewing marketplace information, preparing listings, updating business data, or performing other seller-authorised operations."),
        p(
          "You are responsible for providing valid authorisation, reviewing actions that require your approval, ensuring that the requested actions comply with marketplace policies, and maintaining control over your connected marketplace accounts.",
        ),
        p("IRVAA AI will operate within the permissions and approval requirements applicable to the relevant feature. You should not provide access to accounts that you are not authorised to control."),
      ],
    },
    {
      heading: "Subscription Plans, Fees and Payments",
      blocks: [
        p("IRVAA AI may offer subscription plans on monthly and yearly billing cycles."),
        p("The applicable subscription price, features, AI credit allocation, usage limits, and billing terms will be displayed on the platform or during checkout before purchase."),
        p("By purchasing a subscription, you authorise the applicable payment to be processed through the available payment provider."),
        p("Subscription access and features will depend on the plan purchased and the payment status."),
        p("IRVAA AI may introduce, modify, or discontinue subscription plans and pricing in accordance with applicable law. Any applicable changes to an existing subscription will be communicated as required."),
      ],
    },
    {
      heading: "Subscription Renewal, Cancellation and Refunds",
      blocks: [
        h("10.1 Subscription Renewal"),
        p("Monthly and yearly subscriptions may renew according to the billing terms displayed at the time of purchase. Where automatic renewal applies, the applicable renewal terms will be disclosed during checkout."),
        h("10.2 Cancellation at Any Time"),
        p(
          "You may request cancellation of your subscription at any time through the available account settings or by contacting IRVAA AI support. Cancellation will prevent future renewals where the cancellation is completed before the next applicable renewal or billing date. Unless otherwise stated in your plan, cancellation does not automatically terminate access immediately. Your access may continue until the end of the already-paid subscription period.",
        ),
        h("10.3 Refund Policy"),
        p(
          "All subscription payments are generally non-refundable once successfully processed. A refund will not ordinarily be provided for unused subscription time, change of mind after purchase, failure to use the platform, cancellation of a subscription, unused AI credits, or business results or performance not meeting expectations.",
        ),
        h("10.4 Exceptions for Genuine Errors"),
        p(
          "A refund or payment correction may be considered where there is a genuine billing error, duplicate charge, or verified technical payment error attributable to the payment process or platform. Such cases will be reviewed by IRVAA AI, and any eligible refund or correction will be handled through the applicable payment method and process. Nothing in this section limits any refund or consumer right that cannot legally be excluded under applicable law.",
        ),
      ],
    },
    {
      heading: "AI Credits and Usage Limits",
      blocks: [
        p("Certain IRVAA AI features may operate using AI credits or usage-based limits. Your subscription plan may include a specified number of AI credits."),
        p("Unused AI credits will carry forward to the following month, subject to the applicable plan rules and any clearly disclosed credit limits."),
        p("Credits may be consumed when you use AI-powered features, agents, automation, research, or other credit-based services."),
        p("The platform may display your available credits and usage history. AI credit usage, allocation, and any applicable limits will be communicated through the platform or relevant subscription details."),
        p("Credits are not cash, cannot be withdrawn as money, and are not independently refundable unless required by applicable law or expressly stated by IRVAA AI."),
      ],
    },
    {
      heading: "Seller Data and User Content",
      blocks: [
        p("You retain ownership of the business information, product information, documents, and other content that you submit to IRVAA AI, subject to the rights necessary to provide the services."),
        p(
          "You grant IRVAA AI permission to process and use such information only as reasonably necessary to provide the services you request, operate connected marketplace integrations, generate AI results and reports, execute authorised workflows, maintain and secure the platform, and provide customer support.",
        ),
        p("You are responsible for ensuring that you have the necessary rights and permissions to submit any information or content to IRVAA AI."),
        p("The handling of personal information is further explained in the IRVAA AI Privacy Policy."),
      ],
    },
    {
      heading: "Intellectual Property",
      blocks: [
        p("The IRVAA AI platform, software, design, branding, logos, interface, original content, and related technology are owned by or licensed to IRVAA AI, except for third-party materials."),
        p("You may use the platform only for its intended business purposes and in accordance with these Terms."),
        p(
          "You must not copy or reproduce the platform without permission; reverse engineer or attempt to extract source code, except where legally permitted; resell or redistribute platform access without authorisation; misuse IRVAA AI branding or intellectual property; or attempt to bypass technical restrictions or security measures.",
        ),
      ],
    },
    {
      heading: "Prohibited Activities",
      blocks: [
        p(
          "You agree not to use IRVAA AI for fraudulent, deceptive, or unlawful activities; unauthorised access to marketplace accounts or third-party systems; uploading malicious software or harmful content; violating intellectual property or privacy rights; manipulating marketplace reviews, ratings, or transactions; circumventing subscription payments or usage restrictions; interfering with platform security or availability; or any activity prohibited by applicable laws or marketplace policies.",
        ),
        p("IRVAA AI may restrict or suspend access where it reasonably believes these Terms have been violated."),
      ],
    },
    {
      heading: "Third-Party Services and Availability",
      blocks: [
        p("IRVAA AI may depend on third-party services, including AI providers, payment gateways, hosting providers, marketplace APIs, and other external platforms."),
        p("These services are controlled by their respective providers and may change, become unavailable, or impose additional restrictions."),
        p("IRVAA AI is not responsible for interruptions or changes caused by third-party providers beyond its reasonable control."),
        p("Where possible, IRVAA AI will take reasonable steps to maintain service continuity and communicate material service interruptions."),
      ],
    },
    {
      heading: "Seller Account Suspension and Marketplace Decisions",
      blocks: [
        p("Marketplace platforms independently control their seller account approvals, listing approvals, account health decisions, suspensions, restrictions, and enforcement actions."),
        p("IRVAA AI does not control these marketplace decisions and cannot guarantee that a seller account or product listing will remain active or approved."),
        p("IRVAA AI is not responsible for a marketplace suspension, restriction, listing removal, or account enforcement decision solely because a seller uses the IRVAA AI platform."),
        p("However, this section does not exclude responsibility for IRVAA AI’s own obligations or liabilities where they cannot legally be excluded."),
      ],
    },
    {
      heading: "Data Protection and Privacy",
      blocks: [
        p("Your use of IRVAA AI is also governed by the IRVAA AI Privacy Policy, which explains how personal information and connected business data are collected, processed, stored, shared, and protected."),
        p("You should review the Privacy Policy before connecting marketplace accounts or submitting personal or business information."),
        { type: "details", rows: [{ label: "Privacy Policy", value: "Read the IRVAA AI Privacy Policy", href: "/privacy" }] },
      ],
    },
    {
      heading: "Service Modifications and Maintenance",
      blocks: [
        p("IRVAA AI may update, improve, modify, or discontinue features, tools, integrations, and services from time to time."),
        p("Maintenance, security updates, technical issues, or third-party changes may temporarily affect service availability."),
        p("IRVAA AI will make reasonable efforts to maintain the platform, but uninterrupted or error-free availability is not guaranteed."),
      ],
    },
    {
      heading: "Disclaimer of Warranties",
      blocks: [
        p("IRVAA AI is provided on an “as available” basis, subject to applicable law."),
        p(
          "To the extent permitted by law, IRVAA AI does not guarantee continuous or uninterrupted access, error-free operation of every feature, accuracy of all AI-generated results, availability of every marketplace integration, specific sales, revenue, ranking, or profit outcomes, or approval of listings or continued marketplace account access.",
        ),
        p("You remain responsible for business decisions made using information or recommendations from the platform."),
      ],
    },
    {
      heading: "Limitation of Liability",
      blocks: [
        p(
          "To the maximum extent permitted by applicable law, IRVAA AI will not be liable for indirect, incidental, special, or consequential losses, including loss of profits, revenue, business opportunities, or data arising from the use of the platform.",
        ),
        p("IRVAA AI’s liability for a claim will be limited to the extent permitted under applicable law and will take account of the fees paid for the relevant service during the applicable period."),
        p("Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited, including any mandatory consumer rights or statutory obligations."),
      ],
    },
    {
      heading: "Indemnification",
      blocks: [
        p(
          "You agree to be responsible for claims, losses, damages, and expenses arising from your unlawful use of IRVAA AI, violation of these Terms, infringement of third-party rights, or misuse of connected marketplace accounts.",
        ),
        p("This provision applies only to the extent permitted by applicable law and does not remove any legal responsibility that belongs to IRVAA AI."),
      ],
    },
    {
      heading: "Suspension and Termination of IRVAA AI Accounts",
      blocks: [
        p(
          "IRVAA AI may restrict, suspend, or terminate an account where these Terms are materially violated; fraudulent or unlawful activity is suspected; platform security is at risk; required payments remain unpaid; a third-party provider or marketplace requires access restrictions; or continued service would violate applicable law.",
        ),
        p("Where reasonably possible and legally permitted, IRVAA AI may provide notice and an opportunity to resolve the issue."),
        p("You may stop using IRVAA AI and cancel your subscription at any time under Section 10."),
        p("Any outstanding payment obligations and provisions that are intended to continue after termination will remain applicable."),
      ],
    },
    {
      heading: "Changes to These Terms",
      blocks: [
        p("IRVAA AI may update these Terms from time to time to reflect changes in services, technology, business operations, or applicable laws."),
        p("Updated Terms will be published on the website with a revised “Last Updated” date."),
        p("Your continued use of IRVAA AI after updated Terms become effective constitutes acceptance of the revised Terms, to the extent permitted by law."),
      ],
    },
    {
      heading: "Governing Law and Jurisdiction",
      blocks: [
        p("These Terms will be governed by the laws of India."),
        p(
          "Subject to mandatory legal rights and applicable jurisdiction rules, courts having jurisdiction in Surat, Gujarat, India, will have jurisdiction over disputes arising from these Terms or use of IRVAA AI.",
        ),
        p("Nothing in this section restricts any statutory rights or remedies available to consumers under applicable law."),
      ],
    },
    {
      heading: "Contact Information",
      blocks: [
        p("For questions, complaints, subscription matters, or assistance relating to these Terms, contact:"),
        {
          type: "details",
          boxed: true,
          rows: [{ label: "Business Name", value: e.name }, websiteRow, emailRow("Email"), phoneRow("Phone"), { label: "Business Location", value: e.location }],
        },
        {
          type: "notice",
          label: "Important Notice",
          text: "These Terms and Conditions should be read together with the IRVAA AI Privacy Policy. The proposed Private Limited company registration is currently in progress. The legal business name, registered office address, and corporate identification details should be updated after incorporation is completed.",
        },
      ],
    },
  ],
};
