import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function TypingAnimation({ words, className, typingSpeed = 80, deletingSpeed = 50, pause = 1800 }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [text, setText] = useState('')

  useEffect(() => {
    const current = words[wordIndex]
    let timeout

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIndex + 1))
        setCharIndex((c) => c + 1)
      }, typingSpeed)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIndex - 1))
        setCharIndex((c) => c - 1)
      }, deletingSpeed)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setWordIndex((i) => (i + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause])

  return (
    <span className={cn('inline-block', className)}>
      {text}
      <span className="animate-blink border-r-2 border-violet-400 ml-0.5">&nbsp;</span>
    </span>
  )
}
