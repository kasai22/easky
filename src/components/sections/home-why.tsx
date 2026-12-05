import { Accessibility, Blocks, ClipboardCheck, Handshake, Layers, MessageSquareText, Target, UserRound } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/section";
import { BeforeAfter } from "@/components/infographics/before-after";
import { BrandName } from "@/components/brand/brand-name";

const differentiators = [
  { icon: Layers, title: "Design and development, connected", text: "One process, so design intent survives the build." },
  { icon: Target, title: "Requirements before implementation", text: "We agree what the site must do before writing code." },
  { icon: Handshake, title: "Business-focused decisions", text: "Every page earns its place against your goals." },
  { icon: Accessibility, title: "Responsive and accessible", text: "Built for every screen, keyboard and assistive technology." },
  { icon: Blocks, title: "Reusable, maintainable architecture", text: "Typed components that are simple to extend." },
  { icon: MessageSquareText, title: "Transparent communication", text: "Visible stages, agreed reviews, no surprises." },
  { icon: UserRound, title: "Direct founder involvement", text: "You work with the person accountable for the result." },
  { icon: ClipboardCheck, title: "Structured handover", text: "Access, documentation and editing walkthrough at launch." },
];

export function HomeWhy() {
  return (
    <Section tone="canvas" labelledBy="why-title">
      <SectionHeader
        index="08"
        eyebrow={<>Why <BrandName /></>}
        id="why-title"
        align="split"
        title="Structure is the difference you feel."
        intro="Unstructured projects aren't anyone's fault — they're what happens when no one owns the whole path. A structured engagement makes that path explicit."
      />

      <div data-reveal>
        <BeforeAfter
          beforeLabel="An unstructured website project"
          afterLabel={<>A structured <BrandName /> engagement</>}
          before={[
            "Design starts before goals are agreed",
            "Files handed from designer to developer, intent lost",
            "Scope grows quietly; timelines slip",
            "Mobile and accessibility checked at the end, if at all",
            "Launch day is the last conversation",
          ]}
          after={[
            "A written brief and success criteria come first",
            "One lead carries decisions from design into code",
            "Scope and change control agreed in the proposal",
            "Responsive, accessibility and performance checks built in",
            "Structured handover, with optional ongoing support",
          ]}
        />
      </div>

      <ul className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {differentiators.map((d, i) => {
          const Icon = d.icon;
          return (
            <li key={d.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }} className="group bg-white p-6 transition-colors hover:bg-tint/40">
              <Icon aria-hidden="true" className="size-5 text-accent transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.75} />
              <h3 className="mt-5 font-semibold text-ink">{d.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{d.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
