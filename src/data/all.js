import * as g from './governance.js'
import { EU_MILESTONES, UK_MILESTONES } from './timeline.js'
import { RESULT_CARDS } from './results.js'
import { CHANGELOG } from './changelog.js'
import { FAQ } from './faq.js'

export const EU_FACTS = [...g.EU_RISK_TIERS, ...g.EU_ROLES]
export const GPAI_FACTS = [...g.GPAI_TIERS, ...g.GPAI_NOTES, ...g.VALUE_CHAIN]
export const UK_FACTS = [...g.UK_PRINCIPLES, ...g.UK_REGULATORS, ...g.UK_KEY_LAWS, ...g.UK_COMPLIANCE_STEPS, ...g.UK_NOTES]
export const COMPARISON_FACTS = [...g.COMPARISON, ...g.COMPARISON_NOTES]
export const TIMELINE_FACTS = [...EU_MILESTONES, ...UK_MILESTONES]
export const RESULT_FACTS = Object.values(RESULT_CARDS)
export const ALL_FACTS = [...EU_FACTS, ...GPAI_FACTS, ...UK_FACTS, ...COMPARISON_FACTS, ...TIMELINE_FACTS, ...RESULT_FACTS, ...CHANGELOG, ...FAQ]
