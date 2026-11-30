import { useParams } from "react-router"
import { useQuery } from "@tanstack/react-query";
import { queryOptionMovieDetails } from "../api/queryMovieDetails";
import { FaImdb } from "react-icons/fa6";
import { MdDateRange } from "react-icons/md";
import { LiaLanguageSolid } from "react-icons/lia";


const IMAGE_URL = "https://image.tmdb.org/t/p/original";

export const MoviesDetails = () => {
  const { id } = useParams()
  const { data, isPending } = useQuery(queryOptionMovieDetails(id));

  console.log(data)


  if (isPending) return <p>Loading</p>


  return (
    <div className="w-full  relative">

      <img 
        src={`${IMAGE_URL}${data.backdrop_path}`} 
        alt={data.title} 
        className="h-full w-full object-cover brightness-50 absolute inset-0"
      />

      <div className="bg-black/50 backdrop-blur-sm md:h-full px-4 md:px-15 pb-10 pt-20 md:pt-30">

        <div className="text-white/80 tracking-wider text-center font-roboto-slab py-9 text-[25px] md:text-3xl md:mb-10 ">
          <h1 className="text-shadow-lg text-shadow-black/70">{data.title}</h1>
        </div>

        <div className="flex gap-5 md:gap-9 mb-15">
          <img 
            src={`${IMAGE_URL}${data.poster_path}`} 
            alt={data.title}  
            className="w-50 md:w-80 rounded-[9px]"
          />

          <div className=" justify-between font-roboto-slab text-white/80 text-shadow-lg text-shadow-black/20 flex flex-col py-3">
            <div className="flex flex-col gap-4">
              <p className="flex items-center gap-2 md:text-2xl">
                <MdDateRange size={30} />
                {data.release_date}
              </p>

              <p className="flex items-center gap-2 tracking-widest md:text-2xl">
                <FaImdb size={30} /> 
                {data.vote_average.toFixed(1)}
              </p>

              <p className="flex items-center gap-2 tracking-widest md:text-2xl">
                <LiaLanguageSolid size={30} /> 
                {data.original_language.toUpperCase()}
              </p>
            </div>

            <div>
              <p className="mb-1 md:text-2xl">Genres: </p>
              {data.genres.map(g => (
                <p key={g.id} className="text-white/50 md:text-[20px]">{g.name}</p>
              ))}
            </div>
          </div>

        </div>


        <div className="text-white/70 font-roboto-slab tracking-wider mb-10 md:text-[20px] md:mb-20">
          <p>{data.overview}</p>
        </div>

        <div className="flex justify-between font-roboto-slab ">
          <a href={data.homepage} className="bg-white/80 px-5 py-1 hover:text-white/80 hover:bg-black/50 transition-all ">Original Page</a>

          <a href={`https://www.imdb.com/title/${data.imdb_id}`} className="bg-white/80 px-5 py-1 hover:text-white/80 hover:bg-black/50 transition-all ">IMDB Page</a>
        </div>

      </div>
      
    </div>
  )
}
