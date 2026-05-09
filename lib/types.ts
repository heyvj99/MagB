export type CardType = 'skills' | 'timeline' | 'project' | 'cta'

export interface BaseCard {
  type: CardType
}

export interface SkillsCard extends BaseCard {
  type: 'skills'
  category: string
  skills: string[]
}

export interface TimelineItem {
  role: string
  organisation: string
  period: string
  description: string
}

export interface TimelineCard extends BaseCard {
  type: 'timeline'
  items: TimelineItem[]
}

export interface ProjectCard extends BaseCard {
  type: 'project'
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
}

export interface CTACard extends BaseCard {
  type: 'cta'
  heading: string
  subtext: string
  email: string
  links: { label: string; url: string }[]
}

export type AnyCard = SkillsCard | TimelineCard | ProjectCard | CTACard

export interface ParsedMessage {
  isCard: boolean
  card?: AnyCard
  text?: string
}
