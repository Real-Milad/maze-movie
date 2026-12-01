import { BigImageSlider } from "../components/home/BigImageSlider"
import { SmallImageSlider } from "../components/home/SmallImageSlider"
import { HomeFilter } from "../components/shared/HomeFilter"
import { MediaRow } from "../components/shared/MediaRow"


export const Home = () => {
  

  return (
    <div>
      <BigImageSlider />

      <SmallImageSlider />

      <div className="mx-auto w-[95%] md:w-[93%] xl:w-[95%] mt-10 mb-15 md:mt-15">
        <HomeFilter />
      </div>

      <MediaRow title="Latest Movies"    category="movie"     mode="latest"  direction="rtl" />
      <MediaRow title="Popular Series"   category="series"    mode="popular" direction="ltr" />
      <MediaRow title="Popular Animation" category="animation" mode="popular" direction="rtl" />
      <MediaRow title="Latest Anime"     category="anime"     mode="latest"  direction="ltr" />
    </div>
  )
}
