import { useEffect, useRef } from "react"
import * as THREE from "three"
import GLOBE from "vanta/dist/vanta.globe.min.js"

const ThreeDComponent = ({ vantaKey }: { vantaKey: number }) => {
  const vantaRef = useRef<HTMLDivElement>(null)
  const effectRef = useRef<any>(null)

  useEffect(() => {
    if (!vantaRef.current) return

    effectRef.current = GLOBE({
      el: vantaRef.current,
      THREE,
      color: 0x818CF8,
      backgroundColor: 0x020617,
      gyroControls: true,
    })

    requestAnimationFrame(() => {
      effectRef.current?.resize()
    })

    const t = setTimeout(() => {
      effectRef.current?.resize()
    }, 100)

    return () => {
      clearTimeout(t)
      effectRef.current?.destroy()
      effectRef.current = null
    }
  }, [vantaKey]) 

  return (
    <div
      ref={vantaRef}
      className="absolute inset-0 -z-10 w-full min-h-screen"
    />
  )
}

export default ThreeDComponent
