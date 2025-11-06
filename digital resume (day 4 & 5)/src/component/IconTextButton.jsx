"use client";

import styles from "./components.module.css";
import { AiOutlineDownload } from "react-icons/ai";
import { FaHand } from "react-icons/fa6";

export default function IconTextButton ({data}) {
    if (!data) return null;
    return (
        <a style={{"width": "95%", "display": "flex", "justifyContent": "center"}} href={data.icon==1?"digitalResume.pdf":"https://discord.gg/cUSGgpSaYw"} target="_blank" download>
            <button style={{"backgroundColor": data.color, "border": "1px solid black"}} className={styles.iconTextButton}>
                {data.icon == 1 ? (
                    <AiOutlineDownload style={{"color": "white", "transform": "scale(1.75)"}} className={styles.iconButton}/>
                ) : (
                    <FaHand style={{"color": "black", "transform": "scale(1.25)"}} className={styles.iconButton}/>
                )}
                <p style={{"color": data.icon == 1 ? "white" : "black"}}>{data.text}</p>
            </button>
        </a>
    )
}