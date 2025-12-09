import React from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { navLinks } from '../constants/index.js'


const Navbar = () => {
useGSAP(() => {
    const navTween = gsap.timeline({
        scrollTrigger: {
            trigger: 'nav',
            start: 'bottom top'
        },
    });

    navTween.fromTo(
        'nav', 
        { backgroundColor: 'transparent' }, 
        {
        backgroundColor: '#00000050',
        backgroundFilter: 'blur(10px)',
        duration: 1,
        ease: 'power.inOut',}
    );
});

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-5 z-50">
        <a href="#home" className="flex items-center gap-2">
            <img src="/images/logo.png" alt="logo" />
        </a>
        <ul className="flex gap-8 text-white text-lg mr-10">
            {navLinks.map((link) => (
                <li key={link.id}>
                    <a 
                    href={`#${link.id}`}
                    className="hover:text-gray-400 transition-200">
                        {link.title}
                    </a>
                </li>
            ))}
        </ul>
    </nav>
  )
}

export default Navbar