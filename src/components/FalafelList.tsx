import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { falafelPitch as pitch } from "@/data/falafel-pitch";
import { useLang } from "@/i18n/LanguageContext";

/** Every dish in Falafel VIP by name and protein, folded until asked for. كل أسماء الوصفات، مطوية. */
const FalafelList = ({ className = "" }: { className?: string }) => {
  const { L, lang } = useLang();
  return (
    <Accordion type="single" collapsible className={`mx-auto max-w-2xl ${className}`}>
      <AccordionItem value="all" className="rounded-sm border border-gold/40 bg-gold/5 px-5">
        <AccordionTrigger className="py-4 text-start hover:no-underline [&>svg]:text-gold">
          <span>
            <span className="block text-[15px] font-bold text-gold">{L(pitch.listTitle)}</span>
            <span className="mt-0.5 block text-[13px] text-ivory/75">{L(pitch.listNote)}</span>
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <ul className="divide-y divide-border">
            {pitch.recipes.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-4 py-2.5 text-[14px]">
                <span className="text-ivory/90">{L(item.name)}</span>
                <span className="shrink-0 text-[13px] text-gold">
                  {item.protein} {lang === "ar" ? "غ بروتين" : "g protein"}
                </span>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FalafelList;
