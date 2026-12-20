/**
 * Core domain types for Deepak AI Command Center
 */

export interface Project {
  id: string
  number: string
  title: string
  category: string
  tagline: string
  description: string
  problem?: string
  solution?: string
  features: string[]
  technologies: string[]
  github: string
  demo?: string
  color: string
  accentColor: string
  interactiveType?: 'crimex' | 'solar' | 'flight' | 'mask'
}

export type SkillCategoryType = 'ALL' | 'PROGRAMMING' | 'DATA' | 'ML' | 'AI' | 'TOOLS'

export interface SkillItem {
  name: string
  category: SkillCategoryType
  icon: string
  tag?: string
  description?: string
}

export interface MetricCardData {
  id: string
  metric: string
  label: string
  sublabel: string
  icon: string
  indicatorColor?: string
}

export interface SystemStatusData {
  name: string
  status: 'ONLINE' | 'READY' | 'OPTIMAL' | 'ACTIVE'
  ping: string
  tag: string
}

export interface TerminalEntry {
  type: 'input' | 'output' | 'system' | 'error'
  text: string
  timestamp?: string
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  focus: string[]
  status: string
}

export interface SiteConfig {
  name: string
  handle: string
  sysId: string
  role: string
  subRole: string
  headline: string
  description: string
  supportingText: string
  status: string
  mode: string

  location: string
  email: string
  github: string
  linkedin: string
  education: EducationItem
}
