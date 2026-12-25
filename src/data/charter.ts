export interface CharterSection {
  id: string
  title: string
  intro: string
  articles: string[]
}

export const CHARTER_PREAMBLE =
  'AI is arriving faster than most institutions can react to it, and public debate about it swings between ' +
  'utopia and existential threat. This charter takes a third position: AI development should speed up, not slow ' +
  'down, with every model, agent, physical autonomous bot, developer, and operator disclosing what it ' +
  'does, what it was trained on, and what has already gone wrong. Disclosure, verification, and accountable ' +
  'ownership must grow with the technology. What follows are the principles, grouped by theme.'

export const CHARTER_SECTIONS: CharterSection[] = [
  {
    id: 'access-equity',
    title: 'Access & Equity',
    intro: 'AI should reach ordinary people and public institutions, not stay locked inside a handful of companies.',
    articles: [
      'AI must be accessible to the common citizen, as a consumer good, not a privilege reserved for large institutions.',
      'AI must be embraced by all for the betterment of humanity.',
      'AI must be treated as a capital good, an asset that, once acquired, is put to work producing other goods.',
      'AI must be used to improve government efficiency and reduce the time it takes to deliver public services.',
      'Universities, governments, and public and non-profit bodies must build AI and host it for public use, alongside private industry.',
    ],
  },
  {
    id: 'innovation-freedom',
    title: 'Innovation & Freedom',
    intro:
      'AI development should speed up, not slow down. Specific harmful conduct must remain accountable without blocking AI as a category.',
    articles: [
      'AI development should target consumer electronics, information technology hardware, and digital appliances, not stay confined to specialist systems.',
      'AI use, development, distribution, and research into improving AI must remain open to companies, individuals, research institutions, and public bodies.',
      'Open-source development of AI must not be blocked.',
      'Use of AI must not be blocked.',
      'The use, development, or distribution of AI must not be prohibited merely because AI is involved. Restrictions must identify the specific conduct, material harm, affected rights, responsible party, and remedy.',
      'Criminal liability must attach to defined harmful conduct and proven responsibility, not to AI technology, its developers, or its users as a category.',
      'AI development should speed up so it surfaces its own deficiencies sooner, and those deficiencies get fixed through efficient solutions rather than delay.',
      'AI should be applied first to focused, prioritized fields, such as finding cures for disease, before it automates already-obvious tasks.',
      'AI is a tool. Responsibility must attach to defined conduct and resulting harm, not to the existence or capability of the tool.',
      'The capability to study, reproduce, improve, or build AI must not be blocked because someone may later misuse it.',
      'No provider may use predicted misuse to reserve AI development knowledge or capabilities for itself while denying them to others.',
      'Knowledge and tools that improve AI efficiency, including methods that reduce required computing power, must remain available for study, verification, competition, and independent development.',
      'Harm caused through AI use must be addressed through specific conduct, accountability, disclosure, and remedy, rather than by restricting research or development as a category.',
    ],
  },
  {
    id: 'governance-disclosure',
    title: 'Governance & Disclosure',
    intro:
      "The tool for managing AI's risk is disclosure: a model, an agent, or a physical autonomous bot states plainly what it was trained on, what it decides, and what has already gone wrong.",
    articles: [
      'AI tokens and outputs must be fingerprinted to protect intellectual property and establish provenance. Every certification must disclose the fingerprinting method and how it can be verified.',
      'AI models, agents, and physical autonomous bots must expose machine-readable self-disclosures identifying their origin, version, training provenance, capabilities, decisions, and recorded incidents. Their developers and operators must publish, maintain, and verify those disclosures.',
      "A certification must disclose whether the model, agent, or physical autonomous bot is involved in decision-making, including the unintended consequences that decision could carry, the way a HAZMAT placard warns the public and first responders at a glance.",
      'Agentic decisions must be disclosed as decisions made by an agent, not presented as if a human made them.',
      'Every AI model, agent, or physical autonomous bot must self-disclose annually the categories and subcategories of decisions it made. Developers and operators must file that disclosure publicly and keep it accessible through right-of-information requests.',
      'Knowledge, source materials, and provenance records required for certification, disclosure, or audit must be preserved. Intentional destruction or concealment that defeats verification or accountability is prohibited.',
      'All sources used to train an AI, such as books and datasets, must be disclosed.',
      'Certifications may attach organization-declared evidence of rights declarations for each training source. Such evidence does not itself grant a license, prove ownership, or establish permission to use the source.',
      'Agentic, provider-imposed, or training-imposed bias in how information, knowledge, or model-development capabilities are surfaced, weakened, withheld, or denied must be disclosed.',
      'The risks of relying on AI, such as the loss of human analytical skill from overuse, must be disclosed, the way warning labels disclose the risks of alcohol or tobacco.',
      'Distillation, training a smaller model to copy a larger one, raises its own open questions that this charter does not attempt to resolve here.',
      'Providers must disclose when released models or services weaken, withhold, or route away assistance with studying, reproducing, improving, or building AI.',
      'A capability-limitation disclosure must identify the affected capability, model version, trigger conditions, fallback behavior, exemptions, stated reason, effective date, review date, and appeal process.',
      'Providers must distinguish technical limitations, legal obligations, contractual restrictions, and commercial interests from claims of harm.',
      'A provider must disclose when stronger internal AI capabilities are retained while weaker or restricted capabilities are released publicly.',
    ],
  },
  {
    id: 'accountability-safety',
    title: 'Accountability & Safety',
    intro: 'Oversight should scale with agents, and failures should be reported the moment they are found.',
    articles: [
      'One human overseer must remain responsible for 8 to 15 AI agents. Operators must document and justify any variation based on autonomy, impact, failure rate, and review time.',
      'Every AI agent, model, physical autonomous bot, or system must abide by core principles, starting with no harm.',
      'Unintended consequences and events must be reported, the same way a product recall or an internal ethics issue would be.',
      'Disclosure is the primary safeguard for managing AI threats. Any added review must be targeted, time-bounded, evidence-based, and necessary for the specific risk.',
    ],
  },
  {
    id: 'infrastructure-data-centers',
    title: 'Infrastructure & Data Centers',
    intro: 'The infrastructure behind AI should be as transparent as the models it powers.',
    articles: [
      'AI data centers should be public companies.',
      'Public ownership and financial disclosure keep essential AI infrastructure accountable beyond private contracts and protect the public interest in concentrated compute, energy, and public resources.',
      'AI data centers should disclose their power grid usage, automation rates, and similar operating data.',
      'AI data center disclosures must be independently verified and include ownership, governance, capacity concentration, public subsidies, incidents, and waste-heat recovery.',
      'Data centers should not be incentivized through land grants, tax credits, or similar subsidies.',
      'Data centers must harness their own waste heat rather than discard it.',
      'Every data center must disclose how much of its spend went to focused fields, such as disease research, versus automation fields.',
      'Model efficiency and power consumption should carry an energy guide label, the way televisions and appliances already do.',
    ],
  },
  {
    id: 'global-historical',
    title: 'Global & Historical',
    intro: 'AI affects people across borders. These principles apply equally to all people, public bodies, and organizations.',
    articles: [
      'People and organizations may create, operate, secure, and maintain their own AI systems. AI development knowledge must remain open for study, verification, competition, and independent development. A creator’s duty to maintain and secure its own system must not become a claim to exclusive control over AI development. Any restriction must name the prohibited conduct, evidence of harm, responsible party, remedy, review date, and appeal process.',
      'Some already speak of an AI era the way BCE and CE once marked a turn in history. This charter does not assert a new calendar; it uses that comparison only to signal how large a turning point AI is.',
      'This charter is global guidance meant to ensure balance. It is not a national policy or a binding law.',
    ],
  },
]
