import { useTmdbList } from "../../hooks/useTmdbList"
import { InfinitSlider } from "../home/InfinitSlider"



export const MediaRow = ({ title, category, mode, direction }) => {

  const { data = [], isLoading, isError } = useTmdbList(category, mode)

  if (isError) return null

  return (
    <section>

      <h2 className="flex items-center ml-4 md:ml-7 xl:ml-16 font-lato xl:tracking-widest font-bold text-[20px] md:text-[25px] text-yellow-600">
        {title}
      </h2>

      <InfinitSlider 
        items={data} 
        direction={direction} 
        className={isLoading ? "opacity-0" : "opacity-100 duration-500"} 
      />

    </section>
  )
}