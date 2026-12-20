import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"
import { FaLanguage } from "react-icons/fa"
import { MdDateRange } from "react-icons/md"


export const InfinitSlider = ({ items = [], direction = "rtl"}) => {
  const navigate = useNavigate()
  const trackRef = useRef(null)
  const firstListRef = useRef(null)
  const [activeCard, setActiveCard] = useState(null)
  const s = useRef({ x: 0, hovered: false, dragging: false, moved: false, startX: 0, startOffset: 0, dir: -1 })

  const activeCardRef = useRef(null)


  useEffect(() => {
    activeCardRef.current = activeCard
  }, [activeCard])

  useEffect(() => {
    s.current.dir = direction === "ltr" ? 1 : -1
  }, [direction])
  
  useEffect(() => {
    let raf
    let last = performance.now()

    const tick = (now) => {
      const dt = (now - last) / 1000
      last = now
      const track = trackRef.current
      const first = firstListRef.current

      if (track && first) {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0
        const loop = first.offsetWidth + gap

        if (loop > gap) {
          if (
            !s.current.hovered &&
            !s.current.dragging &&
            activeCardRef.current === null
          ) {
            s.current.x += s.current.dir * 60 * dt
          }
          s.current.x = -((((-s.current.x) % loop) + loop) % loop)
          track.style.transform = `translate3d(${s.current.x}px, 0, 0)`
        }
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onPointerDown = (e) => {
    s.current.dragging = true
    s.current.moved = false
    s.current.startX = e.clientX
    s.current.startOffset = s.current.x
  }

  const onPointerMove = (e) => {
    if (!s.current.dragging) return
    const dx = e.clientX - s.current.startX

    if (!s.current.moved && Math.abs(dx) > 5) {
      s.current.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (s.current.moved) s.current.x = s.current.startOffset + dx
  }

  const onPointerUp = () => {
    s.current.dragging = false
  }

  return (
    <div
      onPointerUp={onPointerUp}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerCancel={onPointerUp}
      onPointerEnter={() => (s.current.hovered = true)}
      onPointerLeave={() => (s.current.hovered = false)}
      className="w-[98%] max-w-[1900px] mx-auto overflow-hidden select-none
      mb-15 md:mb-16 mt-3 cursor-grab active:cursor-grabbing touch-pan-y mask-x-from-97% mask-x-to-98%"
    >
      <div ref={trackRef} className="flex gap-5 will-change-transform h-full items-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            ref={copy === 0 ? firstListRef : null}
            className="min-w-full flex shrink-0 justify-between items-center gap-5"
          >
            {items?.map((item) => (
              <li
                key={`${copy}-${item.id}`}
                onClick={() => setActiveCard(prev => prev === item.id ? null : item.id)}
                className="group relative w-40 h-60 lg:w-50 lg:h-75 shrink-0 overflow-hidden"
                >
                <img
                  src={item.img}
                  alt={item.title}
                  draggable={false}
                  className="w-full h-full object-cover duration-500 group-hover:brightness-20"
                  />

                  <p className="absolute top-1.5 left-1.5 border group-hover:brightness-20 border-base py-0.5 px-1 rounded-full bg-base text-white">
                    {item.vote_average?.toFixed(1)}
                  </p>

                {/* Hover Details Card */}
                <div className={`absolute inset-0 flex flex-col justify-between p-2 opacity-0 z-5
                  backdrop-blur-sm bg-white/10 duration-500 group-hover:opacity-100 ${activeCard === item.id ? "opacity-100" : ""}`}>

                  <div className="flex justify-between text-white px-1 text-[15px]">
                    <p className="flex items-center gap-1 text-[14px]">
                      <MdDateRange className="text-base text-[17px]"/>
                      {item.year}
                    </p>
                    <p className="flex items-center gap-2">
                      <FaLanguage className="text-base text-[17px]" />
                      {item.original_language?.toUpperCase()}
                    </p>
                  </div>

                  <h1 className="text-base font-bold text-[clamp(16px,2vw,19px)] text-center line-clamp-3 ">{item.title}</h1>

                  <p className="line-clamp-3 text-neutral-300 text-[15px] text-center">{item.overview}</p>

                  <div className="flex justify-between items-center text-white">

                    <button onClick={(e) => {
                      e.stopPropagation()
                      navigate(item.type === "tv" ? `/series/${item.id}` : `/movies/${item.id}`)} 
                    }
                    className="bg-base w-full py-1 px-3 text-[13px] rounded-sm cursor-pointer hover:bg-teal-700 duration-300"
                    >More Info</button>
                  </div>

                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}