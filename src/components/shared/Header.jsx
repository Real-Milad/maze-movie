import { Link } from "react-router";
import { NavLinks } from "../header/NavLinks";
import { useEffect, useRef, useState } from "react";

import logoLight from "../../assets/Maze_logo.gif"
import logoDark from "../../assets/Maze_logo_black.gif"
import { CgClose, CgMenuRight } from "react-icons/cg";



export const Header = () => {

  const headRef = useRef(null);
  const lastScrollposRef = useRef(null);

  const [scroll, setScroll] = useState(false);
  const [toggleMenu, setToggleMenu] = useState(false);


  function hideHeader() {
    const isScrollbottom = lastScrollposRef.current < window.scrollY;

    isScrollbottom
    ? headRef.current.style.transform = "translateY(-100%)"
    : headRef.current.style.transform = "translateY(0)";
    
    lastScrollposRef.current = window.scrollY;
  };
  
  useEffect(() => {
    function handleScroll() {
      if (window.scrollY >= 30) {
        setScroll(true);
        hideHeader();
      } 
      else {
        setScroll(false);
        headRef.current.style.transform = "translateY(0)";
        lastScrollposRef.current = window.scrollY;
      };
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", toggleMenu);
  }, [toggleMenu]);

    

  return (
    <>
      {/* Header */}
      <header ref={headRef} className={`
        fixed top-0 inset-x-0 flex justify-between items-center max-w-480 px-3 py-3 
        mx-auto duration-700 z-15  md:px-7 md:py-3 lg:py-3 xl:px-12
        ${scroll ? "backdrop-blur-xl bg-Iron/50" : "bg-transparent"}
      `}>
        
        {/* Maze Movie & Logo */}
        <div className="flex items-center flex-1 lg:justify-start gap-3 min-w-max">

          <img src={logoDark} className={`w-5 xl:w-6  ${scroll ? " hidden xl:hidden xl:dark:hidden" : "hidden xl:block xl:dark:hidden"}`}/>

          <img src={logoLight} className={`w-5 xl:w-6  ${scroll ? "xl:block xl:dark:block" : "block xl:hidden xl:dark:block"}`}/>


          <Link to="/" className={`text-[clamp(20px,6vw,32px)] tracking-wider font-geostar-fill
            text-light xl:text-black xl:dark:text-white ${scroll && "xl:text-white"}`}
          >
            <span className="text-base">Maze</span> Movie
          </Link>
        </div>

        {/* Navbar Links */}
        <NavLinks scroll={scroll} type="bigscreen"/> 
        
        {/* Mobile Menu Open Botton */}
        <CgMenuRight 
          onClick={() => setToggleMenu(true)} 
          className="text-base text-[33px] md:text-[40px] xl:hidden"
        />
      </header>


      {/* Mobile Menu */}
      <div className={`
        fixed inset-0 flex items-center flex-col pt-30 z-50 duration-500 bg-[url(noise.webp)]
        bg-light-bg dark:bg-dark-bg  ${toggleMenu ? "translate-x-0" : "-translate-x-full"}
      `}>

        {/* Close Botton */}
        <CgClose
          onClick={() => setToggleMenu(false)} 
          className="size-8 absolute top-7 right-7 p-1 rounded-full border duration-200 
          cursor-pointer text-Iron dark:text-light hover:text-yellow-600"
        /> 

        {/* Maze Movie Logo */}
        <Link to="/" 
          className="text-[clamp(34px,6vw,40px)] tracking-widest mb-25
          font-geostar-fill duration-400 text-Iron dark:text-light" 
        >
          <span className="text-base">Maze </span>Movie
        </Link>

        {/* Navbar Links */}
        <NavLinks scroll={scroll} setToggleMenu={setToggleMenu} type="smallscreen" />
      </div>

    </>
  )
}
