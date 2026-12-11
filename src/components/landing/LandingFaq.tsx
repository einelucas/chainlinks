"use client";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

export default function LandingFaq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((faq, index) => (
        <Accordion key={faq.question} defaultExpanded={index === 0} disableGutters elevation={0} square className="landing-faq-item">
          <AccordionSummary id={`faq-${index}-heading`} aria-controls={`faq-${index}-content`} expandIcon={<span className="landing-faq-icon" aria-hidden="true">+</span>}>
            {faq.question}
          </AccordionSummary>
          <AccordionDetails><p>{faq.answer}</p></AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
