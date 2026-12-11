import React, {Fragment} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {ChevronDownIcon} from '@heroicons/react/20/solid'
import {Bars3Icon} from '@heroicons/react/24/outline'
import {NavLink, useLocation} from "react-router-dom";
import logoEMDR from "../assets/svg/logoEtienne.svg"
import iconAccueil from "../assets/svg/accueil.svg"
import iconQuoi from "../assets/svg/emdr2.svg"
import iconComment from "../assets/svg/commentmarche.svg"
import iconClinic from "../assets/svg/clinic.svg"
import iconFaq from "../assets/svg/faq.svg"
import iconContact from "../assets/svg/contact.svg"

// Une seule source pour le menu ordinateur et le menu mobile.
const links = [
    {name: "Accueil", url: "/", icon: iconAccueil},
    {
        name: "L'EMDR",
        icon: iconQuoi,
        sublinks: [
            {name: "Juste bouger les yeux ?", url: "/bougerlesyeux"},
            {name: "Pourquoi l’EMDR est-il efficace ?", url: "/emdrefficace"},
            {name: "Comment l’EMDR a-t-il été découvert ?", url: "/emdrdecouvert"},
        ]
    },
    {
        name: "Le protocole",
        icon: iconComment,
        sublinks: [
            {name: "Les 8 phases du protocole", url: "/huitphases"},
            {name: "C'est quoi la méthode EMDR ?", url: "/methode"},
            {name: "Faut-il revivre son trauma pour s’en débarrasser ?", url: "/traumatisme"},
        ]
    },
    {name: "Pour qui ?", url: "/indication-clinique", icon: iconClinic},
    {name: "FAQ", url: "/faq", icon: iconFaq},
    {name: "Contact", url: "/contact", icon: iconContact},
]

const TEL_HREF = "tel:+33633544582";
const TEL_LABEL = "06 33 54 45 82";

const itemClass = (active) =>
    `flex flex-col items-center gap-1 px-2 xl:px-3 py-2 text-[12px] xl:text-[13px] font-semibold uppercase tracking-wide transition-colors ${
        active ? "text-vertflash" : "text-bleu hover:text-vertflash"
    }`;

const transitionProps = {
    as: Fragment,
    enter: "transition ease-out duration-100",
    enterFrom: "transform opacity-0 scale-95",
    enterTo: "transform opacity-100 scale-100",
    leave: "transition ease-in duration-75",
    leaveFrom: "transform opacity-100 scale-100",
    leaveTo: "transform opacity-0 scale-95",
};

const Navbar = () => {
    const {pathname} = useLocation();

    return (
        <nav className="flex h-[90px] w-full items-center justify-between gap-2 bg-white border-b border-gray-200 px-3 xl:px-8">
            {/*LOGO*/}
            <NavLink to="/" className="shrink-0 self-start">
                <img className="pt-3 h-24 lg:h-28 xl:h-36" src={logoEMDR}
                     alt="Étienne Duménil, psychologue spécialiste EMDR à Paris et Pontoise"/>
            </NavLink>

            {/*MENU ORDINATEUR*/}
            <div className="hidden lg:flex flex-1 justify-center font-classic">
                {links.map((link) => link.sublinks ? (
                    <Menu as="div" className="relative" key={link.name}>
                        <Menu.Button
                            className={itemClass(link.sublinks.some((s) => s.url === pathname)) + " focus:outline-none"}>
                            <img className="h-[18px] w-auto" src={link.icon} alt="" aria-hidden="true"/>
                            <span className="flex items-center">
                                {link.name}
                                <ChevronDownIcon className="h-4 w-4 ml-0.5" aria-hidden="true"/>
                            </span>
                        </Menu.Button>
                        <Transition {...transitionProps}>
                            <Menu.Items
                                className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 origin-top rounded-[10px] bg-white shadow-lg ring-1 ring-black/5 border-b-[4px] border-b-vertflash focus:outline-none z-30 py-2">
                                {link.sublinks.map((sublink) => (
                                    <Menu.Item key={sublink.url}>
                                        {({active}) => (
                                            <NavLink
                                                to={sublink.url}
                                                className={`block px-4 py-2 text-sm ${
                                                    active || sublink.url === pathname ? "bg-vertflashPale text-vert" : "text-bleu"
                                                }`}
                                            >
                                                {sublink.name}
                                            </NavLink>
                                        )}
                                    </Menu.Item>
                                ))}
                            </Menu.Items>
                        </Transition>
                    </Menu>
                ) : (
                    <NavLink key={link.name} to={link.url} end className={({isActive}) => itemClass(isActive)}>
                        <img className="h-[18px] w-auto" src={link.icon} alt="" aria-hidden="true"/>
                        {link.name}
                    </NavLink>
                ))}
            </div>

            {/*BOUTONS ORDINATEUR*/}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
                <a href={TEL_HREF} className="btn btn-orange !px-5">{TEL_LABEL}</a>
                <NavLink to="/contact" className="btn btn-orange !px-5 hidden xl:inline-flex">Prendre RDV</NavLink>
            </div>

            {/*MOBILE : TÉLÉPHONE + BURGER*/}
            <div className="flex lg:hidden items-center gap-3">
                <a href={TEL_HREF} className="font-classic font-semibold text-orange text-[15px]">{TEL_LABEL}</a>
                <Menu as="div" className="relative">
                    <Menu.Button
                        className="flex items-center justify-center h-12 w-12 rounded-xl bg-orange text-white focus:outline-none"
                        aria-label="Ouvrir le menu">
                        <Bars3Icon className="h-7 w-7" aria-hidden="true"/>
                    </Menu.Button>
                    <Transition {...transitionProps}>
                        <Menu.Items
                            className="absolute right-0 mt-4 w-[90vw] max-w-[360px] origin-top-right rounded-[10px] bg-white shadow-xl ring-1 ring-black/5 border-b-[4px] border-b-vertflash focus:outline-none z-30 py-2 font-classic">
                            {links.map((link) => link.sublinks ? (
                                <div key={link.name} className="py-1">
                                    <div className="flex items-center gap-2 px-4 pt-2 pb-1 text-[12px] font-semibold uppercase tracking-wide text-gray-500">
                                        <img className="h-4 w-auto" src={link.icon} alt="" aria-hidden="true"/>
                                        {link.name}
                                    </div>
                                    {link.sublinks.map((sublink) => (
                                        <Menu.Item key={sublink.url}>
                                            {({active}) => (
                                                <NavLink to={sublink.url}
                                                         className={`block pl-10 pr-4 py-2 text-[15px] ${active || sublink.url === pathname ? "bg-vertflashPale text-vert" : "text-bleu"}`}>
                                                    {sublink.name}
                                                </NavLink>
                                            )}
                                        </Menu.Item>
                                    ))}
                                </div>
                            ) : (
                                <Menu.Item key={link.name}>
                                    {({active}) => (
                                        <NavLink to={link.url}
                                                 className={`flex items-center gap-2 px-4 py-2.5 text-[15px] font-semibold ${active || link.url === pathname ? "bg-vertflashPale text-vert" : "text-bleu"}`}>
                                            <img className="h-4 w-auto" src={link.icon} alt="" aria-hidden="true"/>
                                            {link.name}
                                        </NavLink>
                                    )}
                                </Menu.Item>
                            ))}
                            <div className="px-4 pt-3 pb-2">
                                <Menu.Item>
                                    <NavLink to="/contact" className="btn btn-orange w-full">Prendre RDV</NavLink>
                                </Menu.Item>
                            </div>
                        </Menu.Items>
                    </Transition>
                </Menu>
            </div>
        </nav>
    );
};

export default Navbar;
