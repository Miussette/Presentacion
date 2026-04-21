import { useState, useRef } from "react";
import { story } from "./data/story";
import situacionImg from "./assets/situacion.png";
import "./App.css";

export default function App() {
   const [scene, setScene] = useState("videoIntro");
  const [showOptions, setShowOptions] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const current = story[scene];
  const isIntro = scene === "intro";
  const isVideoIntro = scene === "videoIntro";
  const isConclusion = !current.options && !current.next;

  return (
    <div className="container">

      <h1 className="title"></h1>

      <div className="video-wrapper">
        {isIntro ? (
          /* IMAGEN DE SITUACIÓN EN INTRO */
          <img
            src={situacionImg}
            alt="Situación"
            style={{ width: "100%", borderRadius: "12px" }}
          />
        ) : (
          /* VIDEO EN LAS DEMÁS ESCENAS */
          <>
            <video
              ref={videoRef}
              key={scene}
              src={current.video}
              autoPlay
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setShowOptions(true)}
            />
            {isVideoIntro && !isPlaying && (
              <div 
                className="overlay" 
                style={{ 
                  display: "flex", 
                  justifyContent: "center", 
                  alignItems: "center", 
                  background: "rgba(0,0,0,0.5)",
                  cursor: "pointer" 
                }}
                onClick={() => videoRef.current?.play()}
              >
                <div className="play-button">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <p style={{ marginTop: "10px", fontWeight: "bold" }}>Reproducir Introducción</p>
                </div>
              </div>
            )}
          </>
        )}

        {/* OVERLAY DE OPCIONES (solo en videos) */}
        {!isIntro && showOptions && current.options && (
          <div className="overlay">
            {current.options.map((opt, index) => (
              <button
                key={index}
                className="button"
                onClick={() => {
                  setScene(opt.next);
                  setShowOptions(false);
                }}
              >
                {opt.text}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="text">{current.text}</p>

      {/* BOTONES DE SELECCIÓN EN INTRO (debajo de la imagen) */}
      {isIntro && current.options && (
        <div style={{ marginTop: "20px" }}>
          {current.options.map((opt, index) => (
            <button
              key={index}
              className="button"
              onClick={() => {
                setScene(opt.next);
                setShowOptions(false);
              }}
            >
              {opt.text}
            </button>
          ))}
        </div>
      )}

      {/* BOTÓN SIGUIENTE (videoIntro → intro, siempre visible) */}
      {isVideoIntro && (
        <button
          className="button"
          style={{ marginTop: "20px" }}
          onClick={() => {
            setScene("intro");
            setShowOptions(false);
          }}
        >
          Siguiente
        </button>
      )}

      {/* BOTÓN CONTINUAR (otras escenas, después del video) */}
      {!isVideoIntro && !current.options && current.next && showOptions && (
        <button
          className="button"
          onClick={() => {
            setScene(current.next!);
            setShowOptions(false);
          }}
        >
          Continuar
        </button>
      )}

      {/* BOTÓN VOLVER AL INICIO */}
      {!isIntro && !isVideoIntro && (
        <button
          className="button"
          style={{ marginTop: "20px", backgroundColor: "#4a90d9" }}
          onClick={() => {
            setScene("intro");
            setShowOptions(false);
          }}
        >
          Volver al contexto
        </button>
      )}
    </div>
  );
}