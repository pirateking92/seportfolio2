"use client";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import NavLink from "./NavLink";
import AnimatedDropdownMenu from "./AnimatedDropdownMenu";
import GradualSpacing from "./ui/gradual-spacing";

interface NavLink {
  title: string;
  path: string;
  openInNewTab?: boolean;
}

const navLinks: NavLink[] = [
  { title: "About", path: "/about" },
  { title: "CV", path: "/cv" },
  { title: "Projects", path: "/productions" },
  { title: "Contact", path: "/contact" },
];

const Navbar = () => {
  const navbarRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const animation = useRef<Animation | null>(null);
  const animationFrameId = useRef<number | null>(null); // Properly typed for requestAnimationFrame

  useEffect(() => {
    // Initialize navbar as visible
    if (navbarRef.current) {
      navbarRef.current.style.opacity = "1";
    }

    // Fade from the current opacity, replacing any fade already in progress
    const fadeTo = (opacity: number, easing: string) => {
      const nav = navbarRef.current;
      if (!nav) return;
      const from = getComputedStyle(nav).opacity;
      animation.current?.cancel();
      nav.style.opacity = String(opacity);
      animation.current = nav.animate([{ opacity: from }, { opacity }], {
        duration: 300,
        easing,
      });
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Only trigger animations if we've scrolled more than a tiny amount
      if (Math.abs(currentScrollY - lastScrollY.current) < 5) {
        return;
      }

      // Scrolling up
      if (currentScrollY < lastScrollY.current) {
        fadeTo(1, "cubic-bezier(0.33, 1, 0.68, 1)"); // ease-out cubic
      }
      // Scrolling down and not at the top of the page
      else if (currentScrollY > 0) {
        fadeTo(0, "cubic-bezier(0.32, 0, 0.67, 0)"); // ease-in cubic
      }

      lastScrollY.current = currentScrollY;
    };

    // Throttle the scroll handler using requestAnimationFrame
    const onScroll = () => {
      // Cancel any pending animation frame
      if (animationFrameId.current !== null) {
        window.cancelAnimationFrame(animationFrameId.current);
      }
      // Schedule the new animation frame
      animationFrameId.current = window.requestAnimationFrame(() =>
        handleScroll(),
      );
    };

    window.addEventListener("scroll", onScroll);

    // Cleanup function
    return () => {
      window.removeEventListener("scroll", onScroll);
      // Cancel any pending animation frame
      if (animationFrameId.current !== null) {
        window.cancelAnimationFrame(animationFrameId.current);
      }
      animation.current?.cancel();
    };
  }, []);

  return (
    <nav
      ref={navbarRef}
      className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-50 mb-5"
    >
      {/* Rest of your JSX remains the same */}
      <div className="flex container items-center justify-between mx-auto p-4">
        <Link
          href="/"
          className="text-lg text-white sm:text-xl md:text-3xl lg:text-4xl"
        >
          <GradualSpacing
            className="font-bodyFont"
            text="Sepy Baghaei | Director"
          />
        </Link>
        <div className="hidden md:block">
          <ul className="text-white flex p-4 md:p-0 md:flex-row md:space-x-8 mt-0">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  href={link.path}
                  title={link.title}
                  openInNewTab={link.openInNewTab}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="md:hidden">
          <AnimatedDropdownMenu links={navLinks} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
