import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

export let lenisInstance: Lenis | null = null;

export const smoother = {
  scrollTop: (val?: number) => {
    if (val !== undefined && lenisInstance) lenisInstance.scrollTo(val, { immediate: true });
    return window.scrollY;
  },
  paused: (isPaused: boolean) => {
    if (lenisInstance) {
      if (isPaused) lenisInstance.stop();
      else lenisInstance.start();
    }
  },
  scrollTo: (target: any, _smooth = true, _offset?: string) => {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { duration: 1.5 });
    } else {
      const elem = typeof target === "string" ? document.querySelector(target) : target;
      elem?.scrollIntoView({ behavior: "smooth" });
    }
  },
};

const Navbar = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    lenis.scrollTo(0, { immediate: true });
    lenis.stop();

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let current = e.currentTarget as HTMLAnchorElement;
          let section = current.getAttribute("data-href");
          if (section) {
            lenis.scrollTo(section, { duration: 1.5 });
          }
        }
      });
    });

    const onResize = () => {
      ScrollTrigger.refresh(true);
    };
    window.addEventListener("resize", onResize);

    return () => {
      gsap.ticker.remove(updateRaf);
      lenis.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          ARYAN KUMAR
        </a>
        <a
          href="mailto:aryankrsha7@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          aryankrsha7@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#what-i-do" href="#what-i-do">
              <HoverLinks text="SKILLS" />
            </a>
          </li>
          <li>
            <a data-href="#career" href="#career">
              <HoverLinks text="EXPERIENCE" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="PROJECTS" />
            </a>
          </li>
          <li>
            <a data-href="#education" href="#education">
              <HoverLinks text="EDUCATION" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
