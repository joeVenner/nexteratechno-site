import { Choices } from "@/components/Choices";
import { Commitments } from "@/components/Commitments";
import { Contact } from "@/components/Contact";
import { Expertise } from "@/components/Expertise";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Levels } from "@/components/Levels";
import { Method } from "@/components/Method";
import { Offer } from "@/components/Offer";
import { Proof } from "@/components/Proof";
import { FAQ } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Offer />
      <Levels />
      <Choices />
      <Expertise />
      <Method />
      <Commitments />
      <Faq id="faq" title="Questions fréquentes" items={FAQ} />
      <Contact />
    </>
  );
}
