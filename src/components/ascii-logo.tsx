"use client"

import { useEffect, useRef } from "react"

const RAW_ASCII = [
  '`7MM"""Mq.                                     ',
  '  MM   `MM.                                    ',
  '  MM   ,M9 `7M\'   `MF\'  ,6"Yb.  `7MMpMMMb.     ',
  '  MMmmdM9    `VA _A9   8)   MM    MM    MM     ',
  '  MM  YM.     `VA9      ,pm9MM    MM    MM     ',
  '  MM   `Mb.    AV      8M   MM    MM    MM     ',
  '.JMML. .JMM. .AM.      `Moo9^Yo..JMML  JMML.   ',
]

const SCRAMBLE_CHARS = "MmWw80#@$%&*+<>/\\|_-=~^`'\":;.,?".split("")
const getRandomChar = () => SCRAMBLE_CHARS[(Math.random() * SCRAMBLE_CHARS.length) | 0]

export function AsciiLogo({
  className = "",
  ariaLabel = "Ryan Krohne",
}: {
  className?: string
  ariaLabel?: string
}) {
  const preRef = useRef<HTMLPreElement | null>(null)

  useEffect(() => {
    const pre = preRef.current
    if (!pre) return

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const charMap = new Map<
      string,
      { el: HTMLSpanElement; originalChar: string; line: number; col: number }
    >()
    const allChars: { el: HTMLSpanElement; originalChar: string; line: number; col: number }[] = []

    pre.querySelectorAll<HTMLSpanElement>("span[data-k]").forEach((span) => {
      const key = span.dataset.k
      const originalChar = span.dataset.ch
      if (!key || !originalChar) return
      const [lineStr, colStr] = key.split("-")
      const line = Number(lineStr)
      const col = Number(colStr)
      const item = { el: span, originalChar, line, col }
      charMap.set(key, item)
      allChars.push(item)
    })

    if (allChars.length === 0) return

    const activeMap = new Map<string, { ttl: number; lastRoll: number }>()
    let animationFrameId = 0
    let lastTime = performance.now()
    let nextAmbientTime = lastTime + 600

    function activate(key: string, ttl: number) {
      const item = charMap.get(key)
      if (!item) return
      const existing = activeMap.get(key)
      if (existing) {
        if (ttl > existing.ttl) existing.ttl = ttl
        return
      }
      activeMap.set(key, { ttl, lastRoll: performance.now() })
      item.el.textContent = getRandomChar()
      item.el.classList.add("is-active")
    }

    function deactivate(key: string) {
      const item = charMap.get(key)
      if (item) {
        item.el.textContent = item.originalChar
        item.el.classList.remove("is-active")
      }
      activeMap.delete(key)
    }

    function tick(now: number) {
      const delta = now - lastTime
      lastTime = now

      activeMap.forEach((state, key) => {
        state.ttl -= delta
        if (state.ttl <= 0) {
          deactivate(key)
          return
        }
        if (now - state.lastRoll >= 55) {
          const item = charMap.get(key)
          if (item) {
            item.el.textContent = getRandomChar()
          }
          state.lastRoll = now
        }
      })

      // Ambient subtle random flickers
      if (now >= nextAmbientTime) {
        const count = 1 + ((Math.random() * 2) | 0)
        for (let i = 0; i < count; i++) {
          const randomItem = allChars[(Math.random() * allChars.length) | 0]
          activate(`${randomItem.line}-${randomItem.col}`, 260 + 220 * Math.random())
        }
        nextAmbientTime = now + 480 + 900 * Math.random()
      }

      animationFrameId = requestAnimationFrame(tick)
    }

    // Initial boot wave from left to right
    const maxCol = Math.max(...RAW_ASCII.map((line) => line.length))
    allChars.forEach((item) => {
      const delay = (item.col / maxCol) * 460 + 260 * Math.random()
      window.setTimeout(() => {
        activate(`${item.line}-${item.col}`, 240 + 260 * Math.random())
      }, delay)
    })

    animationFrameId = requestAnimationFrame(tick)

    let charDimensions: { w: number; h: number } | null = null

    function handlePointer(clientX: number, clientY: number) {
      if (!pre) return
      if (!charDimensions) {
        const computed = getComputedStyle(pre)
        const fontSize = parseFloat(computed.fontSize)
        charDimensions = { w: 0.6 * fontSize, h: 1.05 * fontSize }
      }

      const rect = pre.getBoundingClientRect()
      const col = Math.floor((clientX - rect.left) / charDimensions.w)
      const line = Math.floor((clientY - rect.top) / charDimensions.h)

      if (
        line < 0 ||
        line >= RAW_ASCII.length ||
        col < 0 ||
        col >= RAW_ASCII[line].length ||
        RAW_ASCII[line][col] === " "
      ) {
        return
      }

      // Activate targeted char
      activate(`${line}-${col}`, 520)

      // Neighbor blast effect
      for (let dLine = -1; dLine <= 1; dLine++) {
        for (let dCol = -1; dCol <= 1; dCol++) {
          if (dLine === 0 && dCol === 0) continue
          if (Math.random() > 0.45) continue
          const nLine = line + dLine
          const nCol = col + dCol
          if (
            nLine < 0 ||
            nLine >= RAW_ASCII.length ||
            nCol < 0 ||
            nCol >= RAW_ASCII[nLine].length ||
            RAW_ASCII[nLine][nCol] === " "
          ) {
            continue
          }
          activate(`${nLine}-${nCol}`, 360)
        }
      }
    }

    const onPointerMove = (e: PointerEvent) => handlePointer(e.clientX, e.clientY)
    const onPointerDown = (e: PointerEvent) => handlePointer(e.clientX, e.clientY)

    pre.addEventListener("pointermove", onPointerMove, { passive: true })
    pre.addEventListener("pointerdown", onPointerDown, { passive: true })

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId)
      } else {
        lastTime = performance.now()
        animationFrameId = requestAnimationFrame(tick)
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      cancelAnimationFrame(animationFrameId)
      pre.removeEventListener("pointermove", onPointerMove)
      pre.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      activeMap.forEach((_, key) => deactivate(key))
    }
  }, [])

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      data-trail-exclude="true"
      className={`flex justify-center select-none ${className}`}
    >
      <pre
        ref={preRef}
        className="ascii-logo leading-[1.05] tracking-tight select-none text-neutral-800 dark:text-neutral-200 cursor-crosshair font-mono font-bold"
        style={{ fontSize: "clamp(6px, 1.35vw, 12px)" }}
      >
        {RAW_ASCII.map((line, lineIndex) => (
          <span key={lineIndex}>
            {[...line].map((char, charIndex) =>
              char === " " ? (
                char
              ) : (
                <span
                  key={charIndex}
                  className="ascii-char"
                  data-k={`${lineIndex}-${charIndex}`}
                  data-ch={char}
                  onPointerEnter={(e) => {
                    e.currentTarget.textContent = getRandomChar()
                    e.currentTarget.classList.add("is-active")
                  }}
                >
                  {char}
                </span>
              )
            )}
            {lineIndex < RAW_ASCII.length - 1 ? "\n" : ""}
          </span>
        ))}
      </pre>
    </div>
  )
}
