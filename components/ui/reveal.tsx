'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

const item = (reduce: boolean, delay = 0): Variants => ({
  hidden: { opacity: 0, transform: 'translateY(24px)' },
  shown: {
    opacity: 1,
    transform: 'translateY(0px)',
    transition: reduce
      ? { opacity: { duration: 0.3, delay }, transform: { duration: 0 } }
      : { duration: 0.6, ease: EASE_OUT, delay },
  },
})

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article'
}

export const Reveal = ({ children, className, delay = 0, as = 'div' }: RevealProps) => {
  const reduce = useReducedMotion() ?? false
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={item(reduce, delay)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    >
      {children}
    </Tag>
  )
}

export const RevealGroup = ({ children, className, stagger = 0.06, as = 'div' }: RevealProps & { stagger?: number }) => {
  const Tag = motion[as === 'li' ? 'ul' : as]
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Tag>
  )
}

export const RevealItem = ({ children, className, as = 'div' }: Omit<RevealProps, 'delay'>) => {
  const reduce = useReducedMotion() ?? false
  const Tag = motion[as]
  return (
    <Tag className={className} variants={item(reduce)}>
      {children}
    </Tag>
  )
}
