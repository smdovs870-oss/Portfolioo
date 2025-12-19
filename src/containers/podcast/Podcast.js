import React, { useContext } from "react";
import "./Podcast.scss";
import { podcastSection } from "../../portfolio";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Podcast() {
  const { isDark } = useContext(StyleContext);

  if (!podcastSection || !podcastSection.display) return null;

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main">
        <div className="podcast-header">
          <h1 className="podcast-header-title">{podcastSection.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode podcast-header-subtitle"
                : "subTitle podcast-header-subtitle"
            }
          >
            {podcastSection.subtitle}
          </p>
        </div>

        <div className="podcast-main-div">
          {/* Buraya istədiyin iframe-ləri birbaşa əlavə et */}
          <div className="video-wrapper">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/LAfqVQoGmUg?si=Oz1rTUIREy9pvEjW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>

          <div className="video-wrapper">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/HExSy18IAdo?si=roVjhKXDWPcL9Ask" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
          <div className="video-wrapper">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/XaJkaxeavQc?si=4OjGxbtVOr6xx7d9" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                    </div>
        </div>
      </div>
    </Fade>
  );
}
