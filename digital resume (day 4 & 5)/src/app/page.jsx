"use client";

import styles from "./page.module.css";
import RoundedText from "@/component/RoundedText";
import IconTextButton from "@/component/IconTextButton";
import AboutMe from "../component/AboutMe";
import Form from "../component/Form";
import Testimonials from "../component/Testimonials";
import Skills from "../component/Skills";
import Portfolio from "../component/Portfolio";
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";

export default function Home() {
  const title = "First-year student at Epitech";
  return (
    <div className={styles.bodyDiv}>
      <header className={styles.header}>
        <img className={styles.photo} src="./photo.png" alt="photo" />
        <h1>BUSIRIS THÉO</h1>
        <h3 className={styles.title}>
            {[...title].map((char, index) => (
              <span
                  key={index}
                  className={styles.letter}
                  style={{ animationDelay: `${index * 0.1}s` }}
              >
                {char}
              </span>
            ))}
        </h3>
        <h4>
          Bringing passion, news, profesionalism to every project.
        </h4>
        <div className={styles.roundedTexts}>
          <RoundedText data={{icon: 2, text: "07-81-02-48-12"}}/>
          <RoundedText data={{icon: 1, text: "Paris, France"}}/>
          <RoundedText data={{icon: 3, text: "busiris.theo@gmail.com"}}/>
        </div>
        <div className={styles.iconTextButtons}>
          <IconTextButton data={{icon: 1, text: "Download CV", color: "#0f172a"}}/>
          <IconTextButton data={{icon: 2, text: "Let's talk", color: "white"}}/>
        </div>
        <div className={styles.bubbles}>
          <a href="https://github.com/MXXR-Fivem" target="_blank" className={styles.social}>
            <AiOutlineGithub className={styles.iconBubble}/>
          </a>
          <a href="https://linkedin.com/in/théo-busiris-8854ab389" target="_blank" className={styles.social}>
            <AiOutlineLinkedin className={styles.iconBubble}/>
          </a>
        </div>
      </header>
      <main className={styles.main}>
        <AboutMe/>
        <Portfolio/>
        <Testimonials/>
        <h2 style={{"alignSelf":"center", "margin":"-1.5vh 0 -3.5vh 0"}}>Skills & Expertise</h2>
        <Skills/>
        <Form/>
      </main>
    </div>
  );
}
