import { MessageCircle, Plus } from "lucide-react";
import { Link } from "@/components/LocalLink";
import { Heading } from "@/components/SalesKit";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { whatsappLink } from "@/data/site";
import { useLang } from "@/i18n/LanguageContext";

/** What people ask before they buy, then the chef's WhatsApp. أسئلة ما قبل الشراء، ثم واتساب الشيف. */
const HomeQuestions = () => {
  const { L, lang } = useLang();
  const questions = [...falafelPitch.faqs, ...home.faqs];

  return (
    <section data-no-reveal className="bg-[#050505] py-14 md:py-20">
      <div className="container-luxe">
        <Heading lines={home.faqTitle[lang]} />
        <Accordion type="single" collapsible className="mx-auto mt-8 max-w-3xl space-y-3">
          {questions.map((faq, i) => (
            <AccordionItem key={faq.q.en} value={`faq-${i}`} className="rounded-[18px] border border-gold/30 bg-[#15110a] px-4 transition-colors data-[state=open]:border-gold/70 md:px-6">
              <AccordionTrigger className="group gap-4 py-4 text-start font-sans text-[16px] !font-bold leading-snug text-ivory hover:no-underline md:text-[18px] [&>svg]:hidden">
                {L(faq.q)}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform duration-200 group-data-[state=open]:rotate-45" aria-hidden="true">
                  <Plus className="h-4 w-4" strokeWidth={3} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-[1.85] text-ivory/85 md:text-[16px]">{L(faq.a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-7 flex flex-col items-center gap-2">
          <a
            href={whatsappLink(L(home.askMessage))}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl border-2 border-gold/60 px-7 text-[16px] font-bold text-gold transition-colors hover:border-gold hover:bg-gold/10"
          >
            <MessageCircle className="h-5 w-5" />
            {L(home.ask)}
          </a>
          <Link to="/faq/" className="inline-flex min-h-[44px] items-center text-[14px] text-ivory/75 underline underline-offset-4 hover:text-gold">
            {L(home.faqAll)}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeQuestions;
