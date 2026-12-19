import { useQuery } from "@tanstack/react-query"
import { querySliderOption } from "../../api/querySliders"
import { useCallback, useEffect, useState } from "react";
import { FaImdb } from "react-icons/fa6";
import { useNavigate } from "react-router";
import { MdDateRange } from "react-icons/md";
import { LiaLanguageSolid } from "react-icons/lia";

const IMAGE_URL = "https://image.tmdb.org/t/p/original";


export const SmallImageSlider = () => {
  const { data: slides } = useQuery(querySliderOption())
  const [index, setIndex] = useState(0);
  const navigate = useNavigate()

  
  
  const count = Math.min(slides?.length ?? 0, 6);
  
  useEffect(() => {
    if (count === 0) return;
    
    const id = setInterval(() => {
      setIndex(i => (i + 1) % count);
    }, 10000);
    
    return () => clearInterval(id);
  }, [count]);
  
  
  const prev = () => {
    setIndex(index => index === 0 ? slides?.slice(0,6).length - 1 : index - 1);
  };

  const next = useCallback(() => {
    setIndex(i => (i + 1) % count);
  }, [count]);


  useEffect(() => {
    if (count === 0) return;
    const id = setInterval(next, 10000);
    return () => clearInterval(id);
  }, [next, count]);



  return (
    <section id="Home" className="relative w-full h-dvh z-2 text-center overflow-hidden xl:hidden">

      {slides?.map((slide, i) => 

        <div 
          key={i} 
          className={`slider-item size-full absolute z-2 place-content-center transition-all duration-1000
            ${index === i ? "active opacity-100 visible" : "opacity-0 invisible"}`
          }
        >
          <div className="absolute inset-0  bg-black/60"/>

          <div className="size-full absolute top-0 left-0 -z-1 pointer-events-none bg-black"> 
            <img 
              src={`${IMAGE_URL}${slide.backdrop_path}`} 
              alt={slide.title} 
              key={i} 
              width={1880} 
              height={950} 
              className="size-full object-cover brightness-50"/>
          </div>

          <div className="absolute slider-reveal count inset-0 flex-center gap-5 
          flex-col bg-[url(noise.webp)] text-neutral-300 font-roboto-slab mt-15">

            <img 
              src={`${IMAGE_URL}${slide.poster_path}`} 
              alt={slide.title} 
              className={`slider-reveal hero-banner object-cover border-2 rounded-[7px] 
              w-40 h-60 md:w-60 md:h-80 transition-all border-base/50 duration-900`}
            />

            <div className="flex-center flex-col gap-7 w-full">
              <p className="slider-reveal hero-title text-[30px] w-[90%] tracking-widest relative">
                {slide.title}
              </p>

              <div className="flex justify-center items-start gap-4 md:gap-15 slider-reveal hero-date md:text-2xl">
                <p className="flex items-center gap-2 ">
                  <MdDateRange className="text-base text-3xl" />
                  {slide.release_date.split("-")[0]}
                </p>

                <p className="flex items-center gap-2 tracking-widest">
                  <FaImdb className="text-base text-3xl" /> 
                  {slide.vote_average.toFixed(1)}
                </p>

                <p className="flex items-center gap-2 tracking-widest">
                  <LiaLanguageSolid className="text-base text-3xl" /> 
                  {slide.original_language.toUpperCase()}
                </p>
                
              </div>

              <button 
                className="slider-reveal hero-lang bg-base hover:bg-teal-700 duration-300 py-2 px-9 md:py-3 md:px-12 md:text-[20px] text-white rounded-[5px] mt-5"
                onClick={() => navigate(`/movies/${slide.id}`)}
              >More Info</button>
           


            </div>
          </div>
        
        </div>
      )}
      

      <button onClick={prev} className="absolute top-1/2 left-6 translate-y-[-50%] z-5 text-2xl text-white hidden size-10 md:grid place-items-center rotate-45 border transition duration-500 ">
        <ion-icon name="chevron-back" className="-rotate-45 text-white/80"></ion-icon>
      </button>

      <button onClick={next} className="absolute top-1/2 right-6 translate-y-[-50%] z-5 text-2xl text-white hidden size-10 md:grid place-items-center rotate-45 border transition duration-500 ">
        <ion-icon name="chevron-forward" className="-rotate-45 text-white/80"></ion-icon>
      </button>

      
    </section>
  )
}
