
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import React, { useEffect } from "react";

const Hero = () => {
  // SplitText animation
  useGSAP(() => {
    const heroSplit = new SplitText(".second-name", { type: "chars, words" });
    const paragraphSplit = new SplitText(".second-name", { type: "chars, words" });
  }, []);

  // Hover gear animation
  useEffect(() => {
    const gears = document.querySelectorAll(".gear");

    const handleEnter = (e) => {
      gsap.to(e.currentTarget, { rotation: 360, opacity: 1, duration: 1.2, ease: "power2.out" });
    };

    const handleLeave = (e) => {
      gsap.to(e.currentTarget, { rotation: 0, opacity: 0.7, duration: 1.2, ease: "power2.in" });
    };

    gears.forEach((gear) => {
      gear.addEventListener("mouseenter", () => handleEnter);
      gear.addEventListener("mouseleave", () => handleLeave);
    });

    return () => {
      gears.forEach((gear) => {
        gear.removeEventListener("mouseenter", () => handleEnter);
        gear.removeEventListener("mouseleave", () => handleLeave);
      });
    };
  }, []);

  return (
    <>
      <section id="hero" className="noisy relative z-10 min-h-dvh w-full">
        {/* Ada name */}
        <img
          src="/images/ada.png"
          alt="ada-name"
          className="title-name absolute top-80 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-120 h-80"
        />

        {/* Title */}
        <h1 className="second-name md:mt-120 mt-40 text-2xl md:text-[6vw] leading-none text-center font-[Lora] font-regular">
          LOVELACE
        </h1>

        {/* Body Content */}
        <div className="body-container w-full py-32 px-5">
          <div className="content container mx-auto flex flex-col lg:flex-row justify-between items-start gap-10">
            {/* Left Side */}
            <div className="subtitles flex flex-col space-y-3 max-w-xl ml-12 mt-30">
              <p className="font-[Open_Sans]">Princess of Parallelograms</p>
              <h1 className="font-[Lora] font-bold text-4xl">
                La primera <br /> programadora
              </h1>
            </div>

            {/* Center Image */}
            <div className="flex justify-center items-center">
              <img
                src="/images/ada-portrait.png"
                alt="Ada Lovelace Portrait"
                className="w-190 h-auto shadow-lg object-cover -mt-35 ml-12"
              />
            </div>

            {/* Right Side */}
            <div className="view-about flex flex-col items-end text-right max-w-[300px] ml-auto mr-12 mt-25">
              <p className="font-[Open_Sans] text-justify text-xs md:text-sm lg:text-base">
                AUGUSTA ADA BYRON, condesa, fue mucho más que una matemática victoriana. En una era dominada por engranajes y vapor, imaginó
                un futuro de lógica y lenguaje: el de las máquinas que podrían pensar. <br className="block mt-4"/>
                Hija del poeta Lord Byron y de una madre empeñada en la razón, Ada vivió entre la poesía y la precisión. Su trabajo sobre la
                Máquina Analítica de Charles Babbage dio origen al primer algoritmo concebido para un procesador mecánico. <br className="block mt-4" />
                Entre números, soñó con música. Entre engranajes, vio imaginación. En su mente la chispa que encendió la era digital,
                convivieron el cálculo y la belleza.
              </p>
              <a href="#about">View About</a>
            </div>
          </div>
        </div>

        {/* Gears Section */}
        <div className="container flex flex-wrap justify-center items-center gap-10">
          {[
            { num: "1", text: "Visión imposible" },
            { num: "7", text: "Notas analíticas" },
            { num: "180", text: "Años antes del código" },
            { num: "∞", text: "Infinita inspiración" },
          ].map((item, i) => (
            <div
              key={i}
              className="gear-item relative flex flex-col items-center justify-center"
            >
              <img
                src="/images/gear.png"
                alt={`icon ${i + 1}`}
                className="gear w-80 h-80 opacity-70 transition-all duration-300"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <h1 className="text-[100px] font-[Lora] font-bold">{item.num}</h1>
                <p className="text-2xl font-[Open_Sans] italic font-semibold">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Grids */}
<div className="grid-container w-full grid grid-cols-[60%_40%] gap-6 px-12 py-20">
  {/* Left side */}
  <div className="left-section flex flex-col ml-[3rem] mt-[9rem]"> {/* ← tweak ml for left spacing, mt for vertical offset */}
    {/* Image */}
    <div className="left-image w-full h-[90vh] overflow-hidden rounded-2xl">
      <img
        src="/images/babbage.png"
        alt="babbage"
        className="object-cover w-full h-full rounded-2xl"
      />
    </div>

    {/* Text */}
    <div className="mt-6 max-w-[80%]">
      <h2 className="font-[Lora] text-2xl font-bold mb-2">
        El motor analítico (1843)
      </h2>
      <p className="font-[Open_Sans] text-base text-justify leading-relaxed">
        Colaboración con Charles Babbage. Ada tradució el artículo de Luigi Menabrea y añadió sus propias notas,
        tres veces más extensas que el texto original.
        <br className="block mt-4" /> En la Nota G, describió el primer algoritmo pensado para 
        ser ejecutado por una máquina: una serie de instrucciones para calcular números de Bernoulli.
      </p>
    </div>
  </div>

  {/* Right Side (aligned and adjustable) */}
  <div className="right-section flex flex-col justify-between h-[90vh] gap-6 items-end mt-[9rem] mr-[5rem]"> {/* ← tweak mt for vertical offset */}
    {/* Top */}
    <div className="top-image-group w-[98%] ml-auto"> {/* ← tweak w[%] for image size */}
      <div className="w-full h-[43vh] overflow-hidden rounded-2xl">
        <img
          src="/images/notes.png"
          alt="Top right"
          className="object-cover w-full h-full rounded-2xl"
        />
      </div>
      <div className="mt-4 text-left">
        <h3 className="font-[Lora] text-base font-semibold mb-1">Notas A-G</h3>
        <p className="font-[Open_Sans] text-xs text-justify leading-relaxed">
          Las notas que acompañaban la traducción de Ada Lovelace no eran simplemente comentarios. 
          Fueron su verdadera obra: una exploración de cómo una máquina podía manipular símbolos, 
          no solo números. "La Máquina Analítica no tiene pretensiones de originar nada; 
          puede hacer lo que sepamos ordenarle."
        </p>
      </div>
    </div>

    {/* Bottom */}
    <div className="bottom-image-group w-[98%] ml-auto"> {/* ← tweak w[%] for image size */}
      <div className="w-full h-[38vh] overflow-hidden rounded-2xl">
        <img
          src="/images/eye.png"
          alt="Bottom"
          className="object-cover w-full h-full rounded-2xl object-[50%_40%]" 
          /* ↑ adjust position ratio if image looks cut */
        />
      </div>
      <div className="mt-4 text-left">
        <h3 className="font-[Lora] text-base font-semibold mb-1">
          Visión más allá del cálculo
        </h3>
        <p className="font-[Open_Sans] text-xs text-justify leading-relaxed">
          Ada imaginó que una máquina podría componer música, dibujar, o crear arte si se le enseñaban las reglas.
          En pleno siglo XIX, soñó con la inteligencia artificial.
        </p>
      </div>
    </div>
  </div>
</div>

{/* Cards */}
<div className="cards-container w-full flex justify-center px-19 py-25">
  <img src="/images/fullcard1.png" alt="Card 1" className="overflow-hidden" />
  <img src="/images/fullcard2.png" alt="Card 2" className="overflow-hidden" />
  <img src="/images/fullcard3.png" alt="Card 3" className="overflow-hidden" />
</div>

{/* Timeline Section */}
<div className="timeline-section relative w-full bg-cover bg-center py-32 flex justify-center items-start">
{/* Gears image */}
  <div className="absolute top-0 left-0 w-full flex justify-center items-start">
    <img src="/images/timeline-gears.png" alt="Timeline Gears" className="opacity-[60%]" />
  </div>

  {/* Overlay Image (centered timeline) */}
  <div className="absolute top-0 left-0 w-full flex justify-center items-start mt-[17rem]">
    <img
      src="/images/timeline.png"
      alt="timeline"
      className="object-contain w-[60%] max-w-[215px]" // ← smaller image
    />
  </div>

  {/* Content container */}
  <div className="relative z-20 w-full flex flex-col items-center">
    {/* Title */}
    <h1 className="text-4xl md:text-5xl font-[Lora] text-white text-center mb-53">
      LINEA DEL TIEMPO
    </h1>
    {/* Right Section */}
    <div className="flex flex-col items-end text-left max-w-[450px] mr-[6%] self-end -mt-[3rem]">
      {/* ---- Edit spacing between each section here ↓ ↓ ↓ ---- */}
      <div className="space-y-[6rem]"> 
        {/* 1 */}
        <div>
          <h3 className="font-[Lora] text-2xl font-semibold">1815 – Nace la hija del poeta y la lógica</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed mb-35">
            Ada Augusta Byron nace en Londres, hija de Llord Byron y Anna Isabelle Milbanke, una matemática conocida como
            "la princesa de los paralelogramos".
          </p>
        </div>

        {/* 2 */}
        <div className="">
          <h3 className="font-[Lora] text-2xl font-semibold">1828 – Diseña su primer máquina voladora</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed mb-46">
            A los 13 años diseñó un modelo de máquina voladora inspirada en pájaros, 
            documentando su funcionamiento con precisión matemática.
          </p>
        </div>

        {/* 3 */}
        <div>
          <h3 className="font-[Lora] text-2xl font-semibold mb-2">1833 – Encuentro con Babbage</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed mb-60">
            Conoció a Charles Babbage y quedó fascinada por su idea de la Máquina Analítica. 
            Comenzó una colaboración que marcaría la historia de la computación.
          </p>
        </div>

        {/* 4 */}
        <div>
          <h3 className="font-[Lora] text-2xl font-semibold mb-2">1842 – Matrimonio y trabajos</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed mb-128">
            Se casó con William King, conde de Lovelace. Tradujó y amplió e artículo sobre la Máquina Analítica para Menabrea. 
            En sus notas incluye el primer algoritmo destinado a ser procesado por una máquina
          </p>
        </div>

        {/* 5 */}
        <div>
          <h3 className="font-[Lora] text-2xl font-semibold mb-2">1843 – La visión más allá del cálculo</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed mb-70">
            Ada predice que las máquinas no solo calcularán números, sino que podrán crear música, arte y poesía. Una visión que
            anticipó la IA por más de un siglo.
          </p>
        </div>

        {/* 6 */}
        <div>
          <h3 className="font-[Lora] text-2xl font-semibold mb-2">1852 – Un legado interrumpido</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed mb-70">
            Muere a los 36 años. Su trabajó quedó dormido, hasta ser redescubierto en el siglo XX por los pioneros de la computación.
          </p>
        </div>

        {/* 7 */}
        <div>
          <h3 className="font-[Lora] text-2xl font-semibold mb-2">1853 – El renacimiento de Ada</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed mb-70">
            Sus notas son republicadas. Los científicos reconocen su rol como la primera programadora de la historia.
          </p>
        </div>

        {/* 8 */}
        <div>
          <h3 className="font-[Lora] text-2xl font-semibold mb-2">1980 – EL lenguaje de ADA</h3>
          <p className="font-[Open_Sans] text-sm md:text-base text-justify leading-relaxed">
            Su nombre vive en lenguajes de programación, becas, e instituciones. 
            Ada Lovelace es el símbolo de la unión entre arte, ciencia y tecnología.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="relative z-20 w-full flex flex-col items-center mt-[15rem]">
   <h1 className="text-4xl md:text-5xl font-[Lora] text-white text-center mb-53">
      The future <br /> is woven in <br /> numbers
    </h1>
</div>

<div className="w-full flex justify-center gap-80 px-19 py-25">
  <img src="/images/instagram.png" alt="Card 1" className="overflow-hidden w-20 h-20" />
  <img src="/images/gut.png" alt="Card 2" className="overflow-hidden w-20 h-20" />
  <img src="/images/facebook.png" alt="Card 3" className="overflow-hidden w-20 h-20" />
  <img src="/images/mail.png" alt="Card 3" className="overflow-hidden w-20 h-20" />
</div>

      </section>
    </>

  );
};

export default Hero;
