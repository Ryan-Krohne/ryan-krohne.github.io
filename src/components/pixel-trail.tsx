"use client"

import React, { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from "react"
import { motion, useAnimationControls } from "framer-motion"

export function GooeyFilter({
  id = "gooey-filter-pixel-trail",
  strength = 8,
}: {
  id?: string
  strength?: number
}) {
  return (
    <svg className="hidden absolute" aria-hidden="true" style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        <filter id={id}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={strength} result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  )
}

interface PixelDotProps {
  id: string
  size: number
  fadeDuration: number
  delay: number
  className?: string
}

const PixelDot = memo(function PixelDot({ id, size, fadeDuration, delay, className = "" }: PixelDotProps) {
  const controls = useAnimationControls()

  const trigger = useCallback(() => {
    controls.start({
      opacity: [1, 0],
      transition: { duration: fadeDuration / 1000, delay: delay / 1000 },
    })
  }, [controls, fadeDuration, delay])

  const setRef = useCallback(
    (el: (HTMLDivElement & { __animatePixel?: () => void }) | null) => {
      if (el) {
        el.__animatePixel = trigger
      }
    },
    [trigger]
  )

  return (
    <motion.div
      id={id}
      ref={setRef}
      className={className}
      style={{ width: `${size}px`, height: `${size}px` }}
      initial={{ opacity: 0 }}
      animate={controls}
      exit={{ opacity: 0 }}
    />
  )
})
PixelDot.displayName = "PixelDot"

interface TextRect {
  left: number
  right: number
  top: number
  bottom: number
}

const TEXT_SELECTORS =
  "h1, h2, h3, h4, h5, h6, p, a, button, pre, code, blockquote, figcaption, [data-trail-exclude]"

export function PixelTrail({
  pixelSize = 28,
  fadeDuration = 800,
  delay = 200,
  className = "",
  pixelClassName = "bg-[#737373]",
}: {
  pixelSize?: number
  fadeDuration?: number
  delay?: number
  className?: string
  pixelClassName?: string
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const baseId = useId().replace(/:/g, "")
  const isVisible = useRef(true)
  const lastPos = useRef<{ x: number; y: number } | null>(null)
  const rafId = useRef<number>(0)
  const textRectsRef = useRef<TextRect[]>([])

  const updateDimensions = useCallback(() => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect()
      setDimensions({ width, height })
    }
  }, [])

  const updateTextRects = useCallback(() => {
    if (typeof window === "undefined") return
    const elements = document.querySelectorAll<HTMLElement>(TEXT_SELECTORS)
    const rects: TextRect[] = []
    const PADDING = 10
    const scrollX = window.scrollX || window.pageXOffset || 0
    const scrollY = window.scrollY || window.pageYOffset || 0

    elements.forEach((el) => {
      const clientRects = el.getClientRects()
      if (clientRects.length > 0) {
        for (let i = 0; i < clientRects.length; i++) {
          const r = clientRects[i]
          if (r.width > 0 && r.height > 0) {
            rects.push({
              left: r.left + scrollX - PADDING,
              right: r.right + scrollX + PADDING,
              top: r.top + scrollY - PADDING,
              bottom: r.bottom + scrollY + PADDING,
            })
          }
        }
      } else {
        const b = el.getBoundingClientRect()
        if (b.width > 0 && b.height > 0) {
          rects.push({
            left: b.left + scrollX - PADDING,
            right: b.right + scrollX + PADDING,
            top: b.top + scrollY - PADDING,
            bottom: b.bottom + scrollY + PADDING,
          })
        }
      }
    })

    textRectsRef.current = rects
  }, [])

  useEffect(() => {
    updateDimensions()
    updateTextRects()

    const timer1 = setTimeout(updateTextRects, 100)
    const timer2 = setTimeout(updateTextRects, 400)
    const timer3 = setTimeout(updateTextRects, 1200)

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => updateTextRects()).catch(() => {})
    }

    const onResize = () => {
      updateDimensions()
      updateTextRects()
    }

    window.addEventListener("resize", onResize)
    window.addEventListener("scroll", updateTextRects, { passive: true })

    const observer = new MutationObserver(() => updateTextRects())
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true })
    }

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("scroll", updateTextRects)
      observer.disconnect()
    }
  }, [updateDimensions, updateTextRects])

  const isPointOverText = useCallback((clientX: number, clientY: number) => {
    const pageX = clientX + (window.scrollX || window.pageXOffset || 0)
    const pageY = clientY + (window.scrollY || window.pageYOffset || 0)
    const rects = textRectsRef.current
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i]
      if (pageX >= r.left && pageX <= r.right && pageY >= r.top && pageY <= r.bottom) {
        return true
      }
    }
    return false
  }, [])

  const triggerAt = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const relX = clientX - rect.left
      const relY = clientY - rect.top

      if (relX < 0 || relX > rect.width || relY < 0 || relY > rect.height) return

      const col = Math.floor(relX / pixelSize)
      const row = Math.floor(relY / pixelSize)
      const el = document.getElementById(`${baseId}-pixel-${col}-${row}`) as
        | (HTMLElement & { __animatePixel?: () => void })
        | null
      el?.__animatePixel?.()
    },
    [baseId, pixelSize]
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isVisible.current || !containerRef.current) return

      const currentX = e.clientX
      const currentY = e.clientY

      // Real-time element hit test: check if cursor is directly over any text element
      const target = e.target as Element | null
      const isTargetText = Boolean(
        target?.closest?.(
          "h1, h2, h3, h4, h5, h6, p, a, button, pre, code, blockquote, figcaption, span, [data-trail-exclude]"
        )
      )

      const isCurrentExcluded = isTargetText || isPointOverText(currentX, currentY)

      if (lastPos.current) {
        const dx = currentX - lastPos.current.x
        const dy = currentY - lastPos.current.y
        const dist = Math.hypot(dx, dy)

        // Interpolate intermediate points so trail remains continuous without skipping
        if (dist > pixelSize * 0.75) {
          const steps = Math.min(8, Math.max(2, Math.floor(dist / (pixelSize * 0.5))))
          for (let i = 1; i <= steps; i++) {
            const t = i / steps
            const ptX = lastPos.current.x + dx * t
            const ptY = lastPos.current.y + dy * t
            if (!isPointOverText(ptX, ptY)) {
              triggerAt(ptX, ptY)
            }
          }
        } else if (!isCurrentExcluded) {
          triggerAt(currentX, currentY)
        }
      } else if (!isCurrentExcluded) {
        triggerAt(currentX, currentY)
      }

      lastPos.current = { x: currentX, y: currentY }
    },
    [triggerAt, pixelSize, isPointOverText]
  )

  const handleMouseLeave = useCallback(() => {
    lastPos.current = null
  }, [])

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true })

    const el = containerRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mouseleave", handleMouseLeave)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible.current = entry.isIntersecting && entry.intersectionRatio >= 0.1
      },
      { threshold: [0, 0.1] }
    )
    observer.observe(el)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      observer.disconnect()
      if (rafId.current) cancelAnimationFrame(rafId.current)
      rafId.current = 0
    }
  }, [handleMouseMove, handleMouseLeave])

  const cols = useMemo(() => Math.ceil(dimensions.width / pixelSize), [dimensions.width, pixelSize])
  const rows = useMemo(() => Math.ceil(dimensions.height / pixelSize), [dimensions.height, pixelSize])

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {dimensions.width > 0 &&
        dimensions.height > 0 &&
        Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex pointer-events-none">
            {Array.from({ length: cols }).map((_, c) => (
              <PixelDot
                key={`${c}-${r}`}
                id={`${baseId}-pixel-${c}-${r}`}
                size={pixelSize}
                fadeDuration={fadeDuration}
                delay={delay}
                className={pixelClassName}
              />
            ))}
          </div>
        ))}
    </div>
  )
}
