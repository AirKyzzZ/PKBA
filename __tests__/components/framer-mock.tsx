import { createElement, forwardRef, type ReactNode } from 'react'

const MOTION_PROPS = ['initial', 'animate', 'exit', 'whileInView', 'whileHover', 'whileTap', 'transition', 'viewport', 'variants', 'layout', 'layoutId', 'style']

const element = (tag: string) =>
  forwardRef<HTMLElement, Record<string, unknown> & { children?: ReactNode }>(({ children, ...props }, ref) => {
    const rest = Object.fromEntries(Object.entries(props).filter(([key]) => !MOTION_PROPS.includes(key)))
    return createElement(tag, { ...rest, ref }, children)
  })

export const framerMock = {
  motion: new Proxy({}, { get: (_target, tag: string) => element(tag) }),
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
  useReducedMotion: () => false,
  useScroll: () => ({ scrollYProgress: 0 }),
  useSpring: (value: unknown) => value,
  useTransform: () => 0,
}
