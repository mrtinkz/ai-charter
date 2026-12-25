import { Seo } from '../components/Seo'
import { JsonLd } from '../components/JsonLd'

const FAQ_ITEMS = [
  {
    q: 'Why call this a "charter" and not a policy, framework, or manifesto?',
    a: 'A policy usually belongs to one government or company. A charter is a founding document written for everyone who signs on to it, the way a city charter or a founding charter of an organization sets shared ground rules. This project is written as global guidance, not as one country\'s law, so charter fits the goal better than policy or framework.',
  },
  {
    q: 'Why call it "universal" or "global" when no single body enforces it?',
    a: 'It is universal in scope, not in enforcement. The principles are written to apply anywhere AI is built or used, and any company, government, or individual can choose to follow them and certify against them. Adoption is voluntary and grows one certification at a time, the same way early open standards spread before any regulator required them.',
  },
  {
    q: 'Does this charter want AI to slow down?',
    a: 'No. AI development should speed up, not slow down. Faster development and wider use reveal deficiencies sooner, while disclosure makes those deficiencies visible and helps people fix them.',
  },
  {
    q: 'Is this project a protest, political campaign, or movement?',
    a: 'No. It is an open-source project. Anyone can read, use, copy, fork, discuss, criticize, or propose a change to it through the public repository. Changes can be reviewed in the open before they are merged. The project offers a charter, certifications, public disclosures, labels, and a registry. It does not organize people against a company, ask them to stop buying a service, or ask a government to punish anyone.',
  },
  {
    q: 'Who controls this open-source project?',
    a: 'The repository is public and its license governs how the project can be used and shared. The project follows normal open-source practice: anyone can inspect it, file an issue, open a pull request, fork it, or maintain a compatible copy. Repository maintainers review proposed changes, but no one must accept the charter, certification, or labels to use the open-source work.',
  },
  {
    q: 'Does a link mean the charter agrees with that source?',
    a: 'No. A link can help readers check where a claim or event came from. It does not mean the charter agrees with every statement, action, license, target, or opinion from that source.',
  },
  {
    q: 'Does a blog post become charter policy?',
    a: 'No. A blog post is commentary. It may explain an event or test an idea. A principle becomes charter policy only when it appears in the published charter after an open, reviewable change. A popular post, a famous person, or a protest does not make a claim true.',
  },
  {
    q: 'How should governments and other public bodies read this project?',
    a: 'They should read it as a voluntary, open-source set of ideas and practices. It is not a law, court finding, official accusation, or request to investigate or punish anyone. Governments, companies, and researchers should check the claims themselves and use only what they judge useful.',
  },
  {
    q: 'How does the charter judge a risky or disputed practice?',
    a: 'It asks plain questions: What specific action caused or could cause harm? Who is responsible? What evidence exists? Can disclosure or a narrower remedy work? A prediction or opinion alone does not justify restricting AI development as a whole.',
  },
  {
    q: 'Why disclosure instead of stricter review before release?',
    a: 'Disclosure is the charter\'s primary safeguard because it remains open, inspectable, and fast. A model must state what it can decide, what it was trained on, and what has already gone wrong. Additional review must be targeted, time-bounded, evidence-based, and necessary for a specific risk.',
  },
  {
    q: 'What does certification actually certify?',
    a: 'A certification is a small contract about one model or specialized agent, and one version: who owns it and where it originates, what it is capable of (text, image, audio, video, embeddings), its training parameter scale, how it fingerprints its output, whether it is active, whether it makes agentic decisions on its own, what it was trained on, and any unintended consequences already on record. It can be downloaded, shared, and re-uploaded elsewhere to render the same information.',
  },
  {
    q: 'Why do certifications use hazard icons like HAZMAT placards?',
    a: 'A HAZMAT placard lets a first responder understand risk at a glance, without reading a manual. The icons on a certification do the same job for AI: they flag at a glance whether a model makes agentic decisions, touches public infrastructure, or carries other risks worth knowing about immediately.',
  },
  {
    q: 'What is the 1:8 to 1:15 human in the loop ratio about?',
    a: 'One human overseer must remain responsible for 8 to 15 AI agents. Fewer than eight means more focused oversight. More than fifteen may leave one person unable to review decisions meaningfully. Any variation must be documented and justified by autonomy, impact, failure rate, and review time.',
  },
  {
    q: 'Why must models, agents, and autonomous bots self-disclose?',
    a: 'Self-disclosure makes transparency part of the system, not a separate after-the-fact report. The system exposes a machine-readable certification, while its developer and operator remain responsible for publishing, updating, and verifying the information.',
  },
  {
    q: 'Does source rights evidence prove that a training source could legally be used?',
    a: 'No. It records an organization-declared observation, such as a permission or restriction declaration seen on a stated date. It does not grant a license, prove ownership, establish downstream use, or replace local legal review.',
  },
  {
    q: 'Why does the charter say data centers should not get tax breaks or land incentives?',
    a: 'The charter treats AI infrastructure as productive capital, not as a project that needs public subsidy to exist. If a data center is economically viable, it should be built on its own merits, and the disclosures it makes (power use, automation rates, spend on focused research versus automation) should be public either way.',
  },
  {
    q: 'What is "distillation" and why does the charter skip it?',
    a: 'Distillation is the practice of training a smaller model to copy a larger one\'s behavior. It raises its own set of open questions about attribution and training data that this charter does not try to resolve. It is called out so nobody assumes it was overlooked by accident.',
  },
  {
    q: 'Is any of this legal advice or a binding standard?',
    a: 'No. It is a plain-language starting point. Anyone using it for a real certification, regulation, or contract should have that reviewed by their own legal counsel.',
  },
]

export default function Faq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <div className="flex flex-col gap-8">
      <Seo
        title="FAQ"
        description="Plain answers explaining that the Universal AI Charter is open-source voluntary guidance, not a protest, campaign, law, accusation, or request to punish anyone."
        path="/faq"
      />
      <JsonLd data={faqJsonLd} />
      <div>
        <h1 className="text-3xl font-semibold m-0">Frequently asked questions</h1>
        <p className="mt-2 text-black/70">Plain answers, no fine print.</p>
      </div>

      <div className="flex flex-col gap-6">
        {FAQ_ITEMS.map((item) => (
          <div key={item.q} className="border-b border-slate-200 pb-6">
            <h2 className="text-lg font-semibold m-0">{item.q}</h2>
            <p className="mt-2 text-black/80 m-0">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
