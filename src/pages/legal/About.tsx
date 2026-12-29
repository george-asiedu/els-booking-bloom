import { LegalPage } from "./LegalPage";
import { LEGAL, PLATFORM } from "@/config/platform";
import { useSeo } from "@/lib/seo";

const About = () => {
  useSeo({
    title: `About ${LEGAL.company}`,
    description: `${LEGAL.company} is a registered Ghanaian technology company: software and SaaS, websites, mobile apps, e-commerce, business systems and IT consultancy. Makers of ${PLATFORM.name}.`,
  });
  return (
    <LegalPage
      title={`About ${LEGAL.company}`}
      updated={LEGAL.updated}
      intro={
        <>
          {LEGAL.company} is a technology company registered in Ghana (Business Registration No.{" "}
          {LEGAL.registrationNumber}), based in {LEGAL.address}. We provide information technology and
          digital services: software and SaaS development, websites and mobile apps, e-commerce, business
          management systems, IT consultancy and systems integration. We also run our own products,
          Zuri Studios and Zuri Stores.
        </>
      }
      sections={[
        {
          heading: "What we do for businesses",
          body: [
            "- Software and SaaS development: custom software and subscription applications, from idea and design to launch and support.",
            "- Website and mobile app development: business websites and web applications, and apps for Android and iPhone.",
            "- E-commerce solutions: online shops with catalogue, cart, checkout and Mobile Money and card payments.",
            "- Business management systems: bookings, customers, staff, stock and reports in one place.",
            "- IT consultancy: practical advice on the tools and systems that fit your business.",
            "- Systems integration: connecting payments, messaging, accounting and the other tools you already use.",
            "To discuss a project, use the details on our Contact page. We reply with questions and a written quote before any work starts.",
          ],
        },
        {
          heading: "Our own products",
          body: [
            "- Zuri Studios: a website with online booking for studios and salons. Customers see the services and prices, pick a free time, pay a deposit or the full amount, and get a receipt and a reminder.",
            "- Zuri Stores: an online shop for any seller, with a product catalogue, cart, checkout and order tracking.",
            "Both include customer accounts, loyalty points, reviews, a photo gallery, staff and business insights, so a business can run from one place. They are built on the same skills we offer other businesses.",
          ],
        },
        {
          heading: "Who we work with",
          body: [
            "Independent businesses and growing companies in Ghana that want to be found, booked and paid online without building a technology team: hair, nails, makeup, barbers, spas, shops of every kind, and any business that needs software, a website or an app.",
          ],
        },
        {
          heading: "How we earn, and how payments work",
          body: [
            "Businesses pay us a subscription (or a share of each online payment on the pay-as-you-earn option) to use Zuri Studios or Zuri Stores. The prices are shown on the home page before anyone signs up. Custom projects are priced in a written quote agreed before work starts.",
            "Customers pay businesses through Paystack, by Mobile Money or card. Payments settle to the business's own account. We provide the technology; we do not sell the studios' services or hold their customers' money.",
          ],
        },
        {
          heading: "Our policies",
          body: [
            "The Terms of Service, Privacy Policy and Refund Policy are linked in the footer of every page. Questions about any of them are welcome through the details on our Contact page.",
          ],
        },
      ]}
    />
  );
};

export default About;
