"use client";
import Card from "./Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaWordpress, FaReact, FaFigma } from "react-icons/fa";
import { SiJquery, SiSass, SiTailwindcss, SiNextdotjs, SiTypescript, SiRedux, SiGreensock, SiLaravel } from "react-icons/si";

const journey = [
    // experience
    {
        type: "experience",
        company: "Cubix Technology",
        logoUrl: "/assets/journey/experience/logo-3.png",
        position: "Assistant Manager",
        duration: "01 July 2025 - Present",
        description: "Working on Cubix's main product, a hotel Property Management System (PMS), on both front-end and back-end. The front-end is built with Next.js, React, TypeScript, Redux Toolkit and Bootstrap. The back-end is a modular Laravel 12 (PHP) REST API using Sanctum, Reverb for real-time updates, and role-based permissions. It covers front office, housekeeping, banquet, F&B, HRM, accounts, inventory and CRM.",
        links: [
            "https://www.surestaycoxs.com/",
            "https://wosapphire.com/",
            "https://bestwesternsksctg.com/",
            "https://hotelomniresidency.com/",
            "https://grandpacificbd.com/",
            "https://rms.silvercastleresort.com/",
            "https://macawbd.com/",
            "https://cubixbd.com/",
        ],
    },
    {
        type: "experience",
        company: "Star Connect",
        logoUrl: "/assets/journey/experience/logo-2.svg",
        position: "Senior Front End Developer",
        duration: "01 April 2025 - 30 June 2025",
        description: "Worked on an innovative social media platform using React and Next.js. The platform connects users with verified experts through messaging, video responses, and group calls. Developed responsive user interfaces and key features like the Star Wish module for personalized video messages. Focused on performance optimization, seamless UX, and scalable front-end architecture.",
        links: [
            "https://www.starconnect.com/",
        ],
    },
    {
        type: "experience",
        company: "Pixency",
        logoUrl: "/assets/journey/experience/logo-1.svg",
        position: "Front End Developer",
        duration: "01 Jan 2022 - 31 Mar 2025",
        description: "I am working on Themeforest and have approved the HTML5 Template in Themeforest. Built website using HTML5, NextJS, CSS, Tailwind CSS, Bootstrap, Wordpress Elementor. worked on scalable, useer friendly solutions. Develop web interfaces with cross-browser compatibility and responsiveness delivered pixel-perfect designs."
    },
    {
        type: "experience",
        company: "Pixency",
        logoUrl: "/assets/journey/experience/logo-1.svg",
        position: "Intern - Web Design & Development",
        duration: "01 July 2021 - 01 Jan 2022",
        description: "Collaborated with teams to design and develop responsive, user-friendly websites and web applications. Gained hands-on experience in front-end and back-end development using technologies such as HTML, CSS, JavaScript, and relevant frameworks. Assisted in debugging, troubleshooting, and optimizing website performance for better user experiences. Contributed to creating wireframes, prototypes, and UI/UX enhancements to improve design workflows. Gained exposure to content management systems and web hosting platforms."
    },
    // education
    {
        type: "education",
        institution: "techtute.com",
        logoUrl: "/assets/journey/education/institution.svg",
        qualification: "HTML5 template approved on themeforest",
        duration: "Jun 2022 - Feb 2023",
        description: "Learned temeforest. I am working on Themeforest and have approved the HTML5 Template in Themeforest. Built website using HTML5, CSS3, Bootstrap5 & Jquery."
    },
    {
        type: "education",
        institution: "shikhun.net",
        logoUrl: "/assets/journey/education/logo-2.svg",
        qualification: "Web Development & Section Development",
        duration: "Jan 2022 - Aug 2022",
        description: "Learned Web Development and Section Development concepts, focusing on HTML5, CSS3, Bootstrap5, Javascript and Jquery.."
    },
    {
        type: "education",
        institution: "Udemy",
        logoUrl: "/assets/journey/education/logo-1.svg",
        qualification: "Web Design & Development",
        duration: "July 2021 - Jan 2022",
        description: "Learned Web Design & Development concepts, focusing on HTML5, CSS3, Bootstrap5, Javascript and Jquery. completed hands-on projects to solidify skills."
    },
    // skills
    {
        type: "skill",
        name: "HTML",
        icon: <FaHtml5/>,
        duration: "Learned in 2020",
        description: "Crafted structured web content using HTML effectively for modern websites, ensuring semanting marckup and accessibility."
    },
    {
        type: "skill",
        name: "CSS",
        icon: <FaCss3Alt/>,
        duration: "Learned in 2020",
        description: "Styled resposive web pages using CSS, ensuring an appealing user experience with moder design principles and layouts."
    },
    {
        type: "skill",
        name: "Bootstrap",
        icon: <FaBootstrap/>,
        duration: "Learned in 2021",
        description: "Styled resposive web pages using Bootstrap, ensuring an appealing user experience with moder design principles and layouts."
    },
    {
        type: "skill",
        name: "Javascript",
        icon: <FaJs/>,
        duration: "Learned in 2021",
        description: "Implemented javascript for interactivity, enhancing user  engagement on websites through dynamic content and features."
    },
    {
        type: "skill",
        name: "jQuery",
        icon: <SiJquery/>,
        duration: "Learned in 2021",
        description: "Used jQuery for DOM manipulation, animations, sliders and AJAX in many approved Themeforest HTML5 templates."
    },
    {
        type: "skill",
        name: "Figma",
        icon: <FaFigma/>,
        duration: "Learned in 2021",
        description: "Designed user interfaces in figma, facilitating collaboration and rapid prototyping to meet user needs and project goals."
    },
    {
        type: "skill",
        name: "Wordpress",
        icon: <FaWordpress/>,
        duration: "Learned in 2022",
        description: "Developed dynamic website with wordpress elementor, simplifying content management processes while ensuring scalability and performance."
    },
    {
        type: "skill",
        name: "SASS",
        icon: <SiSass/>,
        duration: "Learned in 2022",
        description: "Wrote maintainable, well-organized styles with SASS variables, mixins and partials for scalable stylesheets."
    },
    {
        type: "skill",
        name: "Tailwind CSS",
        icon: <SiTailwindcss/>,
        duration: "Learned in 2022",
        description: "Built fast, responsive and consistent user interfaces with Tailwind CSS utility classes, including this portfolio."
    },
    {
        type: "skill",
        name: "ReactJS",
        icon: <FaReact/>,
        duration: "Learned in 2022 - present",
        description: "Built dynamic user interfaces using ReactJS, optimizing component driven design for seamless user experience and efficiency. And now i am using modern NEXT JS framework."
    },
    {
        type: "skill",
        name: "Next.js",
        icon: <SiNextdotjs/>,
        duration: "Learned in 2023",
        description: "Built production web apps with Next.js, using server-side rendering, routing and image optimization for fast, SEO-friendly pages."
    },
    {
        type: "skill",
        name: "TypeScript",
        icon: <SiTypescript/>,
        duration: "Learned in 2024",
        description: "Wrote type-safe React and Next.js code with TypeScript, catching bugs early and keeping large codebases easy to maintain."
    },
    {
        type: "skill",
        name: "Redux Toolkit",
        icon: <SiRedux/>,
        duration: "Learned in 2024",
        description: "Managed complex application state with Redux Toolkit, keeping data flow predictable across large dashboards and apps."
    },
    {
        type: "skill",
        name: "GSAP",
        icon: <SiGreensock/>,
        duration: "Learned in 2024",
        description: "Created smooth, engaging scroll and interaction animations with GSAP and Framer Motion to bring interfaces to life."
    },
    {
        type: "skill",
        name: "Laravel",
        icon: <SiLaravel/>,
        duration: "Learned in 2025",
        description: "Building modular Laravel (PHP) REST APIs with authentication, real-time updates and role-based permissions for a hotel PMS."
    },
];

// Cards are sticky and stack on top of each other while scrolling.
// Give every card in a group the height of the tallest one, so a taller
// card never peeks out from under the card stacked on top of it.
const EqualHeightGroup = ({ children }) => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const equalize = () => {
            const boxes = Array.from(el.querySelectorAll("[data-card-box]"));
            boxes.forEach((box) => (box.style.minHeight = ""));
            const max = Math.max(...boxes.map((box) => box.offsetHeight));
            boxes.forEach((box) => (box.style.minHeight = `${max}px`));
        };
        equalize();
        document.fonts?.ready.then(equalize);
        window.addEventListener("resize", equalize);
        return () => window.removeEventListener("resize", equalize);
    }, []);

    return <div ref={ref}>{children}</div>;
};

const Cards = () => {
  return (
    <>
        <Tabs defaultValue="experience" className="w-full flex flex-col items-center">
            <TabsList className="max-w-max mb-[10px]">
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">My skills</TabsTrigger>
            </TabsList>
            <TabsContent value="experience" className="w-full">
                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <EqualHeightGroup>
                        {journey.filter((item) => item.type === "experience").map((card, index) => {
                                return <Card key={index} {...card} />;
                            })}
                        </EqualHeightGroup>
                    </motion.div>
                </AnimatePresence>
            </TabsContent>
            <TabsContent value="education" className="w-full">
                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <EqualHeightGroup>
                        {journey.filter((item) => item.type === "education").map((card, index) => {
                                return <Card key={index} {...card} />;
                            })}
                        </EqualHeightGroup>
                    </motion.div>
                </AnimatePresence>
            </TabsContent>
            <TabsContent value="skills" className="w-full">
                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <EqualHeightGroup>
                        {journey.filter((item) => item.type === "skill").map((card, index) => {
                            return <Card key={index} {...card} />;
                        })}
                        </EqualHeightGroup>
                    </motion.div>

                </AnimatePresence>
            </TabsContent>
        </Tabs>
    </>
  );
};

export default Cards;