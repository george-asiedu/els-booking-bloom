import { LegalPage } from "./LegalPage";
import { LEGAL, PLATFORM } from "@/config/platform";
import { useSeo } from "@/lib/seo";

const About = () => {
  useSeo({
    title: `About ${LEGAL.company}`,
    description: `${LEGAL.company} is a registered Ghanaian company that builds ${PLATFORM.name}: booking, online shop and payment software for businesses.`,
  });
  return (
    <LegalPage
      title={`About ${LEGAL.company}`}
      updated={LEGAL.updated}
      intro={
        <>
          {LEGAL.company} is a software company registered in Ghana (Business Registration No.{" "}
          {LEGAL.registrationNumber}), based in {LEGAL.address}. We build {PLATFORM.name}: online booking,
          shop and payment software that gives small businesses their own website.
        </>
      }
      sections={[
        {
          heading: "What we build",
          body: [
            "- Zuri Studios: a website with online booking for studios and salons. Customers see the services and prices, pick a free time, pay a deposit or the full amount, and get a receipt and a reminder.",
            "- Zuri Stores: an online shop for any seller, with a product catalogue, cart, checkout and order tracking.",
            "Both include customer accounts, loyalty points, reviews, a photo gallery, staff and business insights, so a business can run from one place.",
          ],
        },
        {
          heading: "Who it is for",
          body: [
            "Independent businesses in Ghana that take appointments or sell products and want to be found and paid online without hiring a developer: hair, nails, makeup, barbers, spas and shops of every kind.",
          ],
        },
        {
          heading: "How we earn, and how payments work",
          body: [
            "Businesses pay us a subscription (or a share of each online payment on the pay-as-you-earn option) to use the software. The prices are shown on the home page before anyone signs up.",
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
