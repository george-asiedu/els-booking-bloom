import { Mail, MapPin, Phone } from "lucide-react";
import { LegalPage } from "./legal/LegalPage";
import { LEGAL, PLATFORM } from "@/config/platform";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { whatsappLink } from "@/lib/whatsapp";
import { useSeo } from "@/lib/seo";

const row = "flex items-center gap-3 text-foreground hover:text-primary";

/** Contact page for the Zuri platform itself (a studio has its own /contact). */
const PlatformContact = () => {
  useSeo({
    title: `Contact ${LEGAL.company}`,
    description: `How to reach ${LEGAL.company}, the company behind ${PLATFORM.name}.`,
  });
  const wa = whatsappLink(PLATFORM.whatsapp, `Hi ${PLATFORM.name}, I have a question.`);
  return (
    <LegalPage
      title="Contact us"
      updated={LEGAL.updated}
      intro={
        <div className="space-y-4">
          <p>
            {LEGAL.company}, Business Registration No. {LEGAL.registrationNumber}. We usually reply within one
            working day.
          </p>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${PLATFORM.email}`} className={row}>
                <Mail className="h-4 w-4 text-primary" /> {PLATFORM.email}
              </a>
            </li>
            <li>
              <a href={`tel:+${PLATFORM.phone}`} className={row}>
                <Phone className="h-4 w-4 text-primary" /> {LEGAL.phoneDisplay}
              </a>
            </li>
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={row}>
                  <WhatsappIcon className="h-4 w-4 text-primary" /> WhatsApp {LEGAL.whatsappDisplay}
                </a>
              </li>
            )}
            <li className="flex items-center gap-3 text-foreground">
              <MapPin className="h-4 w-4 text-primary" /> {LEGAL.address}
            </li>
          </ul>
        </div>
      }
      sections={[
        {
          heading: "Which of us to contact",
          body: [
            "- A software, website, app, e-commerce, consultancy or integration project for your business: email us a short description of what you need. We reply within one working day with questions and a written quote.",
            "- A booking, an order or a payment made on a studio's or shop's website: contact that business first, because it holds the booking or order. If you cannot reach them, write to us and we will help.",
            "- A studio or shop owner with a question about your Zuri account, plan or billing: use the details above, or your dashboard.",
            "- Privacy requests and complaints: write to us at the email above (see the Privacy Policy).",
          ],
        },
      ]}
    />
  );
};

export default PlatformContact;
