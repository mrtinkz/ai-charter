import { useRef, useState, type FormEvent } from 'react'

import { Link } from 'react-router-dom'
import CertificationCard from '../components/CertificationCard'
import MultiSelectField from '../components/MultiSelectField'
import { Seo } from '../components/Seo'
import {
  BOT_CATEGORY_DEFINITIONS,
  CAPABILITY_ACCESS_STATUSES,
  CAPABILITY_RESTRICTION_METHODS,
  CAPABILITY_RESTRICTION_REASONS,
  COMPLIANCE_STANDARD_DEFINITIONS,
  DECISION_CATEGORIES,
  HAZARD_CATEGORY_DEFINITIONS,
  INTERNAL_CAPABILITY_AVAILABILITY,
  isCertification,
  MODALITIES,
  newCertificationId,
  NIST_RMF_FUNCTIONS,
  OPERATING_REGION_DEFINITIONS,
  OWNER_TYPE_LABELS,
  RISK_TIER_DEFINITIONS,
  SOURCE_RIGHTS_DECLARATIONS,
  type Certification,
  type CapabilityAccessStatus,
  type CertificationStatus,
  type CertificationSubjectType,
  type DecisionCategorization,
  type DecisionCategory,
  type InternalCapabilityAvailability,
  type Modality,
  type OwnerType,
  type RiskTier,
  type SourceRightsDeclaration,
  type SourceRightsEvidence,
} from '../types/certification'

const DECISION_CATEGORY_NAMES = Object.keys(DECISION_CATEGORIES) as DecisionCategory[]
const OTHER_CATEGORY = 'Other (specify)'
const OWNER_TYPES = Object.keys(OWNER_TYPE_LABELS) as OwnerType[]

const EMPTY_FORM: {
  certificationId: string
  subjectType: CertificationSubjectType
  company: string
  ownerType: OwnerType
  originCountry: string
  modelName: string
  version: string
  status: CertificationStatus
  agentSpecialization: string
  botCategory: string
  modalities: Modality[]
  parameterScale: string
  fingerprintMethod: string
  trainingSources: string
  sourceRightsEvidence: SourceRightsEvidence[]
  agenticDecisionMaking: boolean
  hazardCategories: string[]
  complianceStandards: string[]
  operatingRegions: string[]
  riskTier: '' | RiskTier
  nistFunctions: string[]
  energyProfile: string
  capabilityAccessStatus: '' | CapabilityAccessStatus
  capabilityAffected: string
  capabilityMethods: string[]
  capabilityTriggers: string
  capabilityReasons: string[]
  capabilityEvidence: string
  capabilityInternalAvailability: '' | InternalCapabilityAvailability
  capabilityMeasurement: string
  capabilityImpact: string
  capabilityFallback: string
  capabilityExemptions: string
  capabilityAppeal: string
  capabilityEffectiveDate: string
  capabilityReviewDate: string
  incidentReferences: string[]
  nextDisclosureDate: string
  signatureAlgorithm: string
  signaturePublicKeyUrl: string
  signatureValue: string
  decisionCategorization: DecisionCategorization[]
  unintendedConsequences: string
  effectiveDate: string
  endDate: string
} = {
  certificationId: '',
  subjectType: 'model',
  company: '',
  ownerType: 'company',
  originCountry: '',
  modelName: '',
  version: '',
  status: 'planned',
  agentSpecialization: '',
  botCategory: '',
  modalities: [],
  parameterScale: '',
  fingerprintMethod: '',
  trainingSources: '',
  sourceRightsEvidence: [],
  agenticDecisionMaking: false,
  hazardCategories: [],
  complianceStandards: [],
  operatingRegions: [],
  riskTier: '',
  nistFunctions: [],
  energyProfile: '',
  capabilityAccessStatus: '',
  capabilityAffected: '',
  capabilityMethods: [],
  capabilityTriggers: '',
  capabilityReasons: [],
  capabilityEvidence: '',
  capabilityInternalAvailability: '',
  capabilityMeasurement: '',
  capabilityImpact: '',
  capabilityFallback: '',
  capabilityExemptions: '',
  capabilityAppeal: '',
  capabilityEffectiveDate: '',
  capabilityReviewDate: '',
  incidentReferences: [],
  nextDisclosureDate: '',
  signatureAlgorithm: '',
  signaturePublicKeyUrl: '',
  signatureValue: '',
  decisionCategorization: [],
  unintendedConsequences: '',
  effectiveDate: '',
  endDate: '',
}

type CertifyForm = typeof EMPTY_FORM

// Map any valid certification onto the flat form shape. Missing optional fields (e.g. an older
// certification lacking fields added in a later schema revision) fall back to the empty defaults,
// so an older upload still loads and can be edited into a current-shaped certification.
function certificationToForm(cert: Certification): CertifyForm {
  return {
    certificationId: cert.certificationId ?? EMPTY_FORM.certificationId,
    subjectType: cert.subjectType ?? EMPTY_FORM.subjectType,
    company: cert.company ?? EMPTY_FORM.company,
    ownerType: cert.ownerType ?? EMPTY_FORM.ownerType,
    originCountry: cert.originCountry ?? EMPTY_FORM.originCountry,
    modelName: cert.modelName ?? EMPTY_FORM.modelName,
    version: cert.version ?? EMPTY_FORM.version,
    status: cert.status ?? EMPTY_FORM.status,
    agentSpecialization: cert.agentSpecialization ?? EMPTY_FORM.agentSpecialization,
    botCategory: cert.botCategory ?? EMPTY_FORM.botCategory,
    modalities: cert.modalities ?? EMPTY_FORM.modalities,
    parameterScale: cert.parameterScale ?? EMPTY_FORM.parameterScale,
    fingerprintMethod: cert.fingerprint?.method ?? EMPTY_FORM.fingerprintMethod,
    trainingSources: cert.trainingSources ?? EMPTY_FORM.trainingSources,
    sourceRightsEvidence: cert.sourceRightsEvidence ?? EMPTY_FORM.sourceRightsEvidence,
    agenticDecisionMaking: cert.agenticDecisionMaking ?? EMPTY_FORM.agenticDecisionMaking,
    hazardCategories: cert.hazardCategories ?? EMPTY_FORM.hazardCategories,
    complianceStandards: cert.complianceStandards ?? EMPTY_FORM.complianceStandards,
    operatingRegions: cert.operatingRegions ?? EMPTY_FORM.operatingRegions,
    riskTier: cert.riskTier ?? EMPTY_FORM.riskTier,
    nistFunctions: cert.nistFunctions ?? EMPTY_FORM.nistFunctions,
    energyProfile: cert.energyProfile ?? EMPTY_FORM.energyProfile,
    capabilityAccessStatus: cert.capabilityAccess?.status ?? EMPTY_FORM.capabilityAccessStatus,
    capabilityAffected: cert.capabilityAccess?.affectedCapabilities.join(', ') ?? EMPTY_FORM.capabilityAffected,
    capabilityMethods: cert.capabilityAccess?.restrictionMethods ?? EMPTY_FORM.capabilityMethods,
    capabilityTriggers: cert.capabilityAccess?.triggerConditions ?? EMPTY_FORM.capabilityTriggers,
    capabilityReasons: cert.capabilityAccess?.statedReasons ?? EMPTY_FORM.capabilityReasons,
    capabilityEvidence: cert.capabilityAccess?.evidence ?? EMPTY_FORM.capabilityEvidence,
    capabilityInternalAvailability:
      cert.capabilityAccess?.internalAvailability ?? EMPTY_FORM.capabilityInternalAvailability,
    capabilityMeasurement: cert.capabilityAccess?.measurementMethod ?? EMPTY_FORM.capabilityMeasurement,
    capabilityImpact: cert.capabilityAccess?.measuredImpact ?? EMPTY_FORM.capabilityImpact,
    capabilityFallback: cert.capabilityAccess?.fallbackBehavior ?? EMPTY_FORM.capabilityFallback,
    capabilityExemptions: cert.capabilityAccess?.exemptions ?? EMPTY_FORM.capabilityExemptions,
    capabilityAppeal: cert.capabilityAccess?.appealProcess ?? EMPTY_FORM.capabilityAppeal,
    capabilityEffectiveDate: cert.capabilityAccess?.effectiveDate ?? EMPTY_FORM.capabilityEffectiveDate,
    capabilityReviewDate: cert.capabilityAccess?.reviewDate ?? EMPTY_FORM.capabilityReviewDate,
    incidentReferences: cert.incidentReferences ?? EMPTY_FORM.incidentReferences,
    nextDisclosureDate: cert.nextDisclosureDate ?? EMPTY_FORM.nextDisclosureDate,
    signatureAlgorithm: cert.signature?.algorithm ?? EMPTY_FORM.signatureAlgorithm,
    signaturePublicKeyUrl: cert.signature?.publicKeyUrl ?? EMPTY_FORM.signaturePublicKeyUrl,
    signatureValue: cert.signature?.value ?? EMPTY_FORM.signatureValue,
    decisionCategorization: cert.decisionCategorization ?? EMPTY_FORM.decisionCategorization,
    unintendedConsequences: cert.unintendedConsequences ?? EMPTY_FORM.unintendedConsequences,
    effectiveDate: cert.effectiveDate ?? EMPTY_FORM.effectiveDate,
    endDate: cert.endDate ?? EMPTY_FORM.endDate,
  }
}

export default function Certify() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [downloaded, setDownloaded] = useState<Certification | null>(null)
  const [uploaded, setUploaded] = useState<Certification | null>(null)
  const [uploadError, setUploadError] = useState('')
  const [loadedIntoForm, setLoadedIntoForm] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const [newCategory, setNewCategory] = useState<string>(DECISION_CATEGORY_NAMES[0])
  const [newSubcategory, setNewSubcategory] = useState<string>(DECISION_CATEGORIES[DECISION_CATEGORY_NAMES[0]][0])
  const [customCategory, setCustomCategory] = useState('')
  const [customSubcategory, setCustomSubcategory] = useState('')
  const isOtherCategory = newCategory === OTHER_CATEGORY

  const [modalityCustom, setModalityCustom] = useState('')
  const [sourceEvidenceDraft, setSourceEvidenceDraft] = useState({
    sourceId: '',
    intendedUse: '',
    declarationState: 'indeterminate' as SourceRightsDeclaration,
    observedAt: '',
    declaredBy: '',
    integrityAlgorithm: '',
    integrityValue: '',
    url: '',
  })

  function toggleModality(modality: Modality) {
    setForm((prev) => ({
      ...prev,
      modalities: prev.modalities.includes(modality)
        ? prev.modalities.filter((m) => m !== modality)
        : [...prev.modalities, modality],
    }))
  }

  function addCustomModality() {
    const label = modalityCustom.trim()
    if (!label) return
    setForm((prev) => (prev.modalities.includes(label) ? prev : { ...prev, modalities: [...prev.modalities, label] }))
    setModalityCustom('')
  }

  function removeModality(modality: Modality) {
    setForm((prev) => ({ ...prev, modalities: prev.modalities.filter((m) => m !== modality) }))
  }

  function addSourceRightsEvidence() {
    const sourceId = sourceEvidenceDraft.sourceId.trim()
    const intendedUse = sourceEvidenceDraft.intendedUse.trim()
    const declaredBy = sourceEvidenceDraft.declaredBy.trim()
    const url = sourceEvidenceDraft.url.trim()
    const integrityAlgorithm = sourceEvidenceDraft.integrityAlgorithm.trim()
    const integrityValue = sourceEvidenceDraft.integrityValue.trim()

    if (!sourceId || !intendedUse || !sourceEvidenceDraft.observedAt || !declaredBy) {
      setFormError('Complete source ID, intended use, observed date, and declaring organization.')
      return
    }
    if (url) {
      try {
        if (!url.startsWith('https://') || new URL(url).protocol !== 'https:') throw new Error('not-https')
      } catch {
        setFormError('Source-rights evidence URLs must use https.')
        return
      }
    }
    if ((integrityAlgorithm && !integrityValue) || (!integrityAlgorithm && integrityValue)) {
      setFormError('Provide both the integrity algorithm and value, or leave both empty.')
      return
    }
    if (form.sourceRightsEvidence.some((evidence) => evidence.sourceId === sourceId)) {
      setFormError('Each disclosed training source can have one source-rights evidence record.')
      return
    }

    setForm((prev) => ({
      ...prev,
      sourceRightsEvidence: [
        ...prev.sourceRightsEvidence,
        {
          sourceId,
          intendedUse,
          declarationState: sourceEvidenceDraft.declarationState,
          observedAt: sourceEvidenceDraft.observedAt,
          declaredBy,
          ...(integrityAlgorithm
            ? { integrity: { algorithm: integrityAlgorithm, value: integrityValue } }
            : {}),
          ...(url ? { url } : {}),
        },
      ],
    }))
    setSourceEvidenceDraft({
      sourceId: '',
      intendedUse: '',
      declarationState: 'indeterminate',
      observedAt: '',
      declaredBy: '',
      integrityAlgorithm: '',
      integrityValue: '',
      url: '',
    })
    setFormError('')
  }

  function removeSourceRightsEvidence(index: number) {
    setForm((prev) => ({
      ...prev,
      sourceRightsEvidence: prev.sourceRightsEvidence.filter((_, evidenceIndex) => evidenceIndex !== index),
    }))
  }

  function addDecisionCategorization() {
    const category = isOtherCategory ? customCategory.trim() : newCategory
    const subcategory = isOtherCategory ? customSubcategory.trim() : newSubcategory
    if (!category || !subcategory) return
    setForm((prev) => {
      const exists = prev.decisionCategorization.some(
        (entry) => entry.category === category && entry.subcategory === subcategory,
      )
      if (exists) return prev
      return {
        ...prev,
        decisionCategorization: [...prev.decisionCategorization, { category, subcategory }],
      }
    })
    if (isOtherCategory) {
      setCustomCategory('')
      setCustomSubcategory('')
    }
  }

  function removeDecisionCategorization(index: number) {
    setForm((prev) => ({
      ...prev,
      decisionCategorization: prev.decisionCategorization.filter((_, i) => i !== index),
    }))
  }

  const [formError, setFormError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setFormError('')
    if (!form.company || !form.modelName || !form.version || !form.effectiveDate || !form.originCountry) return
    if (form.subjectType === 'agent' && !form.agentSpecialization) {
      setFormError('Specify what the agent specializes in.')
      return
    }
    if (form.subjectType === 'autonomous-bot' && !form.botCategory) {
      setFormError('Select the operating domain for the autonomous bot.')
      return
    }
    if (!form.fingerprintMethod.trim()) {
      setFormError('Disclose how AI tokens and outputs are fingerprinted and verified.')
      return
    }
    if (!form.capabilityAccessStatus) {
      setFormError('Disclose whether released capability is restricted, unrestricted, or undisclosed.')
      return
    }
    if (!form.capabilityInternalAvailability) {
      setFormError('Disclose internal availability of the affected capabilities.')
      return
    }
    if (form.capabilityAccessStatus === 'restricted') {
      if (
        !form.capabilityAffected.trim() ||
        form.capabilityMethods.length === 0 ||
        !form.capabilityTriggers.trim() ||
        form.capabilityReasons.length === 0 ||
        !form.capabilityEvidence.trim() ||
        !form.capabilityMeasurement.trim() ||
        !form.capabilityImpact.trim()
      ) {
        setFormError('Restricted capability requires affected capabilities, methods, triggers, reasons, evidence, measurement, and measured impact.')
        return
      }
      if (
        !form.capabilityFallback.trim() ||
        !form.capabilityExemptions.trim() ||
        !form.capabilityAppeal.trim() ||
        !form.capabilityEffectiveDate ||
        !form.capabilityReviewDate
      ) {
        setFormError('Restricted capability requires fallback, exemptions, appeal, effective date, and review date disclosures.')
        return
      }
    }
    if (
      form.capabilityEffectiveDate &&
      form.capabilityReviewDate &&
      form.capabilityReviewDate < form.capabilityEffectiveDate
    ) {
      setFormError('Capability restriction review date cannot be before its effective date.')
      return
    }
    if (form.endDate && form.endDate < form.effectiveDate) {
      setFormError('End date cannot be before the effective date.')
      return
    }

    const {
      fingerprintMethod,
      sourceRightsEvidence,
      signatureAlgorithm,
      signaturePublicKeyUrl,
      signatureValue,
      riskTier,
      capabilityAccessStatus,
      capabilityAffected,
      capabilityMethods,
      capabilityTriggers,
      capabilityReasons,
      capabilityEvidence,
      capabilityInternalAvailability,
      capabilityMeasurement,
      capabilityImpact,
      capabilityFallback,
      capabilityExemptions,
      capabilityAppeal,
      capabilityEffectiveDate,
      capabilityReviewDate,
      ...rest
    } = form
    if (!capabilityAccessStatus || !capabilityInternalAvailability) return
    // Immutable: keep the existing id when editing an uploaded certification, mint one only when absent.
    const certificationId = form.certificationId || newCertificationId()
    const cert: Certification = {
      schema: 'ai-charter-certification-v1',
      ...rest,
      certificationId,
      fingerprint: { present: true, method: fingerprintMethod.trim() },
      ...(sourceRightsEvidence.length > 0 ? { sourceRightsEvidence } : {}),
      ...(riskTier ? { riskTier } : {}),
      capabilityAccess: {
        status: capabilityAccessStatus,
        affectedCapabilities: capabilityAffected
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        restrictionMethods: capabilityMethods,
        triggerConditions: capabilityTriggers.trim(),
        statedReasons: capabilityReasons,
        evidence: capabilityEvidence.trim(),
        internalAvailability: capabilityInternalAvailability,
        measurementMethod: capabilityMeasurement.trim(),
        measuredImpact: capabilityImpact.trim(),
        fallbackBehavior: capabilityFallback.trim(),
        exemptions: capabilityExemptions.trim(),
        appealProcess: capabilityAppeal.trim(),
        effectiveDate: capabilityEffectiveDate,
        reviewDate: capabilityReviewDate,
      },
      ...(signatureValue.trim()
        ? {
            signature: {
              algorithm: signatureAlgorithm.trim(),
              publicKeyUrl: signaturePublicKeyUrl.trim(),
              value: signatureValue.trim(),
            },
          }
        : {}),
      issuedDate: new Date().toISOString().slice(0, 10),
    }

    // Persist the minted id back into the form so a repeat download keeps the same identifier.
    if (!form.certificationId) setForm((prev) => ({ ...prev, certificationId }))

    const blob = new Blob([JSON.stringify(cert, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${cert.modelName}-${cert.version}-certification.json`.replace(/\s+/g, '-')
    link.click()
    URL.revokeObjectURL(url)

    setDownloaded(cert)
  }

  function handleFile(file: File | undefined) {
    setUploadError('')
    setUploaded(null)
    setLoadedIntoForm(false)
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        if (!isCertification(parsed)) {
          setUploadError('That file is not a recognized ai-charter certification.')
          return
        }
        setUploaded(parsed)
        setForm(certificationToForm(parsed))
        setDownloaded(null)
        setFormError('')
        setLoadedIntoForm(true)
      } catch {
        setUploadError('Could not read that file as JSON.')
      }
    }
    reader.readAsText(file)
  }

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex flex-col gap-10">
      <Seo
        title="Certify a Model"
        description="Download an AI model, agent, or autonomous bot certification, or upload one to render it. Certification is a public contract covering origin, capabilities, training sources, agentic decision-making, and unintended consequences."
        path="/certify"
      />
      <div>
        <h1 className="text-3xl font-semibold m-0">Certify a model, agent, or autonomous bot</h1>
        <p className="mt-2 text-black/70">
          Certification is a contract: it names who owns and built the model, agent, or autonomous bot, where it
          originates, what it is capable of, its scale, how it fingerprints its output, whether it makes agentic
          decisions, and what unintended consequences have been reported. Fill in the form to download a
          certification file, or upload one to render it below.
        </p>
        <p className="mt-3 text-black/70 bg-blue-50 rounded-lg px-4 py-3 text-sm max-w-2xl">
          To list your certification in the public{' '}
          <Link to="/registry" className="text-blue-600 font-medium">
            registry
          </Link>
          , download it below, add the JSON file to <code>src/data/certifications/</code> in this repository, and
          open a pull request. Anyone can review it before it goes live.
        </p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5 border border-slate-200 rounded-lg p-6">
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm mb-1">What are you certifying?</legend>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="subjectType"
                checked={form.subjectType === 'model'}
                onChange={() => setForm({ ...form, subjectType: 'model' })}
              />
              Base model
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="subjectType"
                checked={form.subjectType === 'agent'}
                onChange={() => setForm({ ...form, subjectType: 'agent' })}
              />
              Specialized agent
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="subjectType"
                checked={form.subjectType === 'autonomous-bot'}
                onChange={() => setForm({ ...form, subjectType: 'autonomous-bot' })}
              />
              Autonomous bot (physical)
            </label>
          </div>
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="flex flex-col gap-1 text-sm">
            Owner name (company, organization, or individual)
            <input
              required
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Owner type
            <select
              value={form.ownerType}
              onChange={(e) => setForm({ ...form, ownerType: e.target.value as OwnerType })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {OWNER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {OWNER_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Country of origin
            <input
              required
              placeholder="e.g. United States, or Undisclosed"
              value={form.originCountry}
              onChange={(e) => setForm({ ...form, originCountry: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            {form.subjectType === 'model' ? 'Model name' : 'Underlying model name'}
            <input
              required
              value={form.modelName}
              onChange={(e) => setForm({ ...form, modelName: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Version
            <input
              required
              value={form.version}
              onChange={(e) => setForm({ ...form, version: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Training parameter scale
            <input
              placeholder="e.g. 7B, 24B, 1.8T, or Undisclosed"
              value={form.parameterScale}
              onChange={(e) => setForm({ ...form, parameterScale: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Status
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as CertificationStatus })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="planned">Planned</option>
              <option value="active">Active</option>
              <option value="deactivated">Deactivated</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Effective date
            <input
              required
              type="date"
              value={form.effectiveDate}
              onChange={(e) => setForm({ ...form, effectiveDate: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            End date (optional)
            <input
              type="date"
              value={form.endDate}
              min={form.effectiveDate || undefined}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Risk tier (EU AI Act)
            <select
              value={form.riskTier}
              onChange={(e) => setForm({ ...form, riskTier: e.target.value as '' | RiskTier })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Not classified</option>
              {RISK_TIER_DEFINITIONS.map((tier) => (
                <option key={tier.value} value={tier.value} title={tier.description}>
                  {tier.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Energy / compute profile
            <input
              placeholder="e.g. 0.8 kWh per 1M tokens, or Undisclosed"
              value={form.energyProfile}
              onChange={(e) => setForm({ ...form, energyProfile: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Next yearly disclosure due (optional)
            <input
              type="date"
              value={form.nextDisclosureDate}
              onChange={(e) => setForm({ ...form, nextDisclosureDate: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
        </div>

        <fieldset className="flex flex-col gap-4 border border-slate-200 rounded-lg p-4">
          <legend className="text-sm font-medium px-1">Provider capability access</legend>
          <p className="text-xs text-black/70 m-0">
            Disclose provider-imposed restrictions, routing, internal/external capability differences, evidence, and measured effects.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1 text-sm">
              Access status
              <select
                required
                value={form.capabilityAccessStatus}
                onChange={(e) =>
                  setForm({
                    ...form,
                    capabilityAccessStatus: e.target.value as '' | CapabilityAccessStatus,
                  })
                }
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select status</option>
                {CAPABILITY_ACCESS_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-sm">
              Internal capability
              <select
                required
                value={form.capabilityInternalAvailability}
                onChange={(e) =>
                  setForm({
                    ...form,
                    capabilityInternalAvailability:
                      e.target.value as '' | InternalCapabilityAvailability,
                  })
                }
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select internal availability</option>
                {INTERNAL_CAPABILITY_AVAILABILITY.map((availability) => (
                  <option key={availability} value={availability}>
                    {availability}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {form.capabilityAccessStatus === 'restricted' && (
            <>
              <label className="flex flex-col gap-1 text-sm">
                Affected capabilities
                <input
                  required
                  placeholder="Comma-separated, e.g. model architecture, optimizer research, scaling"
                  value={form.capabilityAffected}
                  onChange={(e) => setForm({ ...form, capabilityAffected: e.target.value })}
                  className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </label>
              <MultiSelectField
                legend="Restriction methods"
                help="Select every disclosed mechanism."
                options={CAPABILITY_RESTRICTION_METHODS.map((label) => ({ label }))}
                values={form.capabilityMethods}
                onChange={(next) => setForm((prev) => ({ ...prev, capabilityMethods: next }))}
                allowCustom
                customLabel="Add another restriction method"
              />
              <label className="flex flex-col gap-1 text-sm">
                Trigger conditions
                <textarea
                  required
                  rows={3}
                  placeholder="Topics, classifiers, user groups, request patterns, or other conditions that activate the restriction"
                  value={form.capabilityTriggers}
                  onChange={(e) => setForm({ ...form, capabilityTriggers: e.target.value })}
                  className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </label>
              <MultiSelectField
                legend="Stated reasons"
                help="Separate the provider's stated reason categories. A stated claim is not proof."
                options={CAPABILITY_RESTRICTION_REASONS.map((label) => ({ label }))}
                values={form.capabilityReasons}
                onChange={(next) => setForm((prev) => ({ ...prev, capabilityReasons: next }))}
                allowCustom
                customLabel="Add another reason"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1 text-sm">
                  Evidence
                  <textarea
                    required
                    rows={3}
                    placeholder="Evidence, publication, experiment, or public reference; state when none exists"
                    value={form.capabilityEvidence}
                    onChange={(e) => setForm({ ...form, capabilityEvidence: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Measurement method
                  <textarea
                    required
                    rows={3}
                    placeholder="How restriction coverage, false positives, refusals, or routing were measured"
                    value={form.capabilityMeasurement}
                    onChange={(e) => setForm({ ...form, capabilityMeasurement: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Measured impact
                  <textarea
                    required
                    rows={3}
                    placeholder="Measured result, including false-positive or impact figures"
                    value={form.capabilityImpact}
                    onChange={(e) => setForm({ ...form, capabilityImpact: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Fallback behavior
                  <textarea
                    required
                    rows={3}
                    placeholder="Refusal, older model, reduced response, no fallback, or another behavior"
                    value={form.capabilityFallback}
                    onChange={(e) => setForm({ ...form, capabilityFallback: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Exemptions
                  <textarea
                    required
                    rows={3}
                    placeholder="People, organizations, programs, uses, or none"
                    value={form.capabilityExemptions}
                    onChange={(e) => setForm({ ...form, capabilityExemptions: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Appeal process
                  <textarea
                    required
                    rows={3}
                    placeholder="How users challenge a restriction or false positive"
                    value={form.capabilityAppeal}
                    onChange={(e) => setForm({ ...form, capabilityAppeal: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Effective date
                  <input
                    required
                    type="date"
                    value={form.capabilityEffectiveDate}
                    onChange={(e) => setForm({ ...form, capabilityEffectiveDate: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Review date
                  <input
                    required
                    type="date"
                    min={form.capabilityEffectiveDate || undefined}
                    value={form.capabilityReviewDate}
                    onChange={(e) => setForm({ ...form, capabilityReviewDate: e.target.value })}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
              </div>
            </>
          )}
        </fieldset>

        {form.subjectType === 'agent' && (
          <label className="flex flex-col gap-1 text-sm">
            Agent specialization
            <input
              required
              placeholder="e.g. Grid outage dispatch and restoration sequencing"
              value={form.agentSpecialization}
              onChange={(e) => setForm({ ...form, agentSpecialization: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>
        )}

        {form.subjectType === 'autonomous-bot' && (
          <label className="flex flex-col gap-1 text-sm">
            Operating domain
            <select
              required
              value={form.botCategory}
              onChange={(e) => setForm({ ...form, botCategory: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select a domain…</option>
              {BOT_CATEGORY_DEFINITIONS.map((category) => (
                <option key={category.value} value={category.value} title={category.description}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>
        )}

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm mb-1">Capabilities (modalities)</legend>
          <div className="flex flex-wrap gap-4">
            {MODALITIES.map((modality) => (
              <label key={modality} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.modalities.includes(modality)}
                  onChange={() => toggleModality(modality)}
                />
                {modality}
              </label>
            ))}
          </div>
          <div className="flex flex-wrap items-end gap-3 mt-1">
            <label className="flex flex-col gap-1 text-sm">
              Not listed? Add a custom capability
              <input
                value={modalityCustom}
                onChange={(e) => setModalityCustom(e.target.value)}
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <button
              type="button"
              onClick={addCustomModality}
              className="border border-blue-600 text-blue-600 font-medium px-4 py-2 rounded hover:bg-blue-50"
            >
              Add
            </button>
          </div>
          {form.modalities.filter((m) => !MODALITIES.includes(m)).length > 0 && (
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0 mt-1">
              {form.modalities
                .filter((modality) => !MODALITIES.includes(modality))
                .map((modality) => (
                  <li key={modality} className="flex items-center gap-2 text-sm bg-blue-50 rounded-full px-3 py-1">
                    {modality}
                    <button
                      type="button"
                      onClick={() => removeModality(modality)}
                      aria-label={`Remove ${modality}`}
                      className="text-blue-700 font-semibold"
                    >
                      &times;
                    </button>
                  </li>
                ))}
            </ul>
          )}
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm mb-1">Fingerprinting</legend>
          <p className="text-xs text-black/70 m-0">
            Required. Disclose how AI tokens and outputs carry a durable, verifiable provenance signal.
          </p>
          <input
            required
            placeholder="Fingerprint, signature, watermark, or equivalent method and verification"
            value={form.fingerprintMethod}
            onChange={(e) => setForm({ ...form, fingerprintMethod: e.target.value })}
            className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </fieldset>

        <label className="flex flex-col gap-1 text-sm">
          Training sources (books, datasets, disclosures)
          <textarea
            required
            rows={3}
            value={form.trainingSources}
            onChange={(e) => setForm({ ...form, trainingSources: e.target.value })}
            className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </label>

        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm mb-1">Source rights evidence (optional)</legend>
          <p className="text-xs text-black/70 m-0">
            Organization-declared observation only. This is not legal proof, a license, or permission to use a source.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-sm">
              Source ID
              <input
                value={sourceEvidenceDraft.sourceId}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({ ...prev, sourceId: e.target.value }))
                }
                placeholder="Stable identifier from the source disclosure"
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              Intended use
              <input
                value={sourceEvidenceDraft.intendedUse}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({ ...prev, intendedUse: e.target.value }))
                }
                placeholder="e.g. Model training"
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              Declaration observed
              <select
                value={sourceEvidenceDraft.declarationState}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({
                    ...prev,
                    declarationState: e.target.value as SourceRightsDeclaration,
                  }))
                }
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                {SOURCE_RIGHTS_DECLARATIONS.map((state) => (
                  <option key={state} value={state}>
                    {state.replaceAll('-', ' ')}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-sm">
              Date observed
              <input
                type="date"
                value={sourceEvidenceDraft.observedAt}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({ ...prev, observedAt: e.target.value }))
                }
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm sm:col-span-2">
              Declared by
              <input
                value={sourceEvidenceDraft.declaredBy}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({ ...prev, declaredBy: e.target.value }))
                }
                placeholder="Organization or responsible role"
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              Integrity algorithm (optional)
              <input
                value={sourceEvidenceDraft.integrityAlgorithm}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({ ...prev, integrityAlgorithm: e.target.value }))
                }
                placeholder="e.g. sha256 or ed25519"
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              Integrity value (optional)
              <input
                value={sourceEvidenceDraft.integrityValue}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({ ...prev, integrityValue: e.target.value }))
                }
                placeholder="Hash or signature value"
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm sm:col-span-2">
              Evidence URL (optional, HTTPS)
              <input
                type="url"
                value={sourceEvidenceDraft.url}
                onChange={(e) =>
                  setSourceEvidenceDraft((prev) => ({ ...prev, url: e.target.value }))
                }
                placeholder="https://example.org/source-evidence"
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
          </div>
          <button
            type="button"
            onClick={addSourceRightsEvidence}
            className="self-start border border-blue-600 text-blue-600 font-medium px-4 py-2 rounded hover:bg-blue-50"
          >
            Add source evidence
          </button>
          {form.sourceRightsEvidence.length > 0 && (
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              {form.sourceRightsEvidence.map((evidence, index) => (
                <li key={`${evidence.sourceId}-${evidence.observedAt}-${index}`} className="bg-blue-50 rounded p-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium m-0">{evidence.sourceId}</p>
                      <p className="text-black/70 m-0">
                        {evidence.declarationState.replaceAll('-', ' ')} on {evidence.observedAt} for{' '}
                        {evidence.intendedUse}
                      </p>
                      <p className="text-black/60 m-0">Declared by {evidence.declaredBy}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSourceRightsEvidence(index)}
                      aria-label={`Remove source evidence ${evidence.sourceId}`}
                      className="text-blue-700 font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </fieldset>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.agenticDecisionMaking}
            onChange={(e) => setForm({ ...form, agenticDecisionMaking: e.target.checked })}
          />
          This model or agent makes agentic decisions
        </label>

        <MultiSelectField
          legend="Hazard categories to disclose"
          help="HAZMAT-style placards. Pick from the list or add your own."
          options={HAZARD_CATEGORY_DEFINITIONS}
          values={form.hazardCategories}
          onChange={(next) => setForm((prev) => ({ ...prev, hazardCategories: next }))}
          allowCustom
          customLabel="Not listed? Add a custom hazard category"
        />

        <MultiSelectField
          legend="Data-handling & compliance standards"
          help="Sensitive data classes and regulations this model or agent is certified to handle safely, e.g. PII, HIPAA, GDPR, SECRET."
          options={COMPLIANCE_STANDARD_DEFINITIONS}
          values={form.complianceStandards}
          onChange={(next) => setForm((prev) => ({ ...prev, complianceStandards: next }))}
          allowCustom
          customLabel="Not listed? Add another standard"
        />

        <MultiSelectField
          legend="Approved operating regions"
          help="Where this model or agent is cleared to operate."
          options={OPERATING_REGION_DEFINITIONS}
          values={form.operatingRegions}
          onChange={(next) => setForm((prev) => ({ ...prev, operatingRegions: next }))}
          allowCustom
          customLabel="Not listed? Add a region"
        />

        <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 m-0">
          Compliance standards and operating regions are self-disclosed by the owner, not independently audited by
          this project. Treat them as a claim to verify, the same as any other field on the certification.
        </p>

        <MultiSelectField
          legend="NIST AI RMF functions addressed"
          help="Which NIST AI Risk Management Framework functions this certification maps to."
          options={NIST_RMF_FUNCTIONS.map((fn) => ({ label: fn }))}
          values={form.nistFunctions}
          onChange={(next) => setForm((prev) => ({ ...prev, nistFunctions: next }))}
        />

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm mb-1">
            Decision categorization &amp; sub-categorization (yearly disclosure)
          </legend>
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1 text-sm">
              Category
              <select
                value={newCategory}
                onChange={(e) => {
                  const category = e.target.value
                  setNewCategory(category)
                  if (category !== OTHER_CATEGORY) {
                    setNewSubcategory(DECISION_CATEGORIES[category as DecisionCategory][0])
                  }
                }}
                className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                {DECISION_CATEGORY_NAMES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
                <option value={OTHER_CATEGORY}>{OTHER_CATEGORY}</option>
              </select>
            </label>
            {isOtherCategory ? (
              <>
                <label className="flex flex-col gap-1 text-sm">
                  Custom category
                  <input
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Custom sub-category
                  <input
                    value={customSubcategory}
                    onChange={(e) => setCustomSubcategory(e.target.value)}
                    className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </label>
              </>
            ) : (
              <label className="flex flex-col gap-1 text-sm">
                Sub-category
                <select
                  value={newSubcategory}
                  onChange={(e) => setNewSubcategory(e.target.value)}
                  className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  {DECISION_CATEGORIES[newCategory as DecisionCategory].map((subcategory) => (
                    <option key={subcategory} value={subcategory}>
                      {subcategory}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <button
              type="button"
              onClick={addDecisionCategorization}
              className="border border-blue-600 text-blue-600 font-medium px-4 py-2 rounded hover:bg-blue-50"
            >
              Add
            </button>
          </div>
          {form.decisionCategorization.length > 0 && (
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0 mt-1">
              {form.decisionCategorization.map((entry, index) => (
                <li
                  key={`${entry.category}-${entry.subcategory}`}
                  className="flex items-center gap-2 text-sm bg-blue-50 rounded-full px-3 py-1"
                >
                  {entry.category} &rsaquo; {entry.subcategory}
                  <button
                    type="button"
                    onClick={() => removeDecisionCategorization(index)}
                    aria-label={`Remove ${entry.category} / ${entry.subcategory}`}
                    className="text-blue-700 font-semibold"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          )}
        </fieldset>

        <label className="flex flex-col gap-1 text-sm">
          Unintended consequences on record
          <textarea
            rows={2}
            value={form.unintendedConsequences}
            onChange={(e) => setForm({ ...form, unintendedConsequences: e.target.value })}
            placeholder="None reported."
            className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </label>

        <MultiSelectField
          legend="Incident references (public URLs)"
          help="Links to logged incidents behind the consequences above, e.g. an AI Incident Database entry."
          options={[]}
          values={form.incidentReferences}
          onChange={(next) => setForm((prev) => ({ ...prev, incidentReferences: next }))}
          allowCustom
          customLabel="Add an incident URL"
          placeholder="No preset list, add URLs below"
        />

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm mb-1">Signature (optional, for provenance)</legend>
          <p className="text-xs text-black/60 m-0 -mt-1 mb-1">
            Paste a detached signature over this certification so others can verify who issued it. Sign the JSON
            with this field removed.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              placeholder="Algorithm, e.g. ed25519"
              value={form.signatureAlgorithm}
              onChange={(e) => setForm({ ...form, signatureAlgorithm: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              placeholder="Public key URL"
              value={form.signaturePublicKeyUrl}
              onChange={(e) => setForm({ ...form, signaturePublicKeyUrl: e.target.value })}
              className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <input
            placeholder="Signature value (base64)"
            value={form.signatureValue}
            onChange={(e) => setForm({ ...form, signatureValue: e.target.value })}
            className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </fieldset>

        {formError && <p className="text-red-600 text-sm m-0">{formError}</p>}

        <button
          type="submit"
          className="self-start bg-blue-600 text-white font-medium px-5 py-2 rounded hover:bg-blue-700"
        >
          Download certification
        </button>
      </form>

      {downloaded && (
        <div>
          <h2 className="text-xl font-semibold mb-3">Downloaded certification</h2>
          <CertificationCard cert={downloaded} />
        </div>
      )}

      <div className="border-t border-slate-200 pt-8">
        <h2 className="text-xl font-semibold m-0">Upload a certification</h2>
        <p className="mt-2 text-black/70">
          Have a certification file already? Upload it to render it below and load its values into the form above, so
          you can edit it and download a new certification. Older files missing newer fields still load; the missing
          fields start empty.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="mt-3 text-sm"
        />
        {uploadError && <p className="text-red-600 text-sm mt-2">{uploadError}</p>}
        {loadedIntoForm && (
          <p className="mt-3 text-sm text-green-800 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            Loaded into the form above. Edit the fields, then{' '}
            <button type="button" onClick={scrollToForm} className="text-blue-600 font-medium underline">
              go to the form
            </button>{' '}
            to download a new certification.
          </p>
        )}
        {uploaded && (
          <div className="mt-5">
            <CertificationCard cert={uploaded} />
          </div>
        )}
      </div>
    </div>
  )
}
