import React from "react";
import "./insurance-intro.scss";

import defaultCircle from "../assets/insurance/circle.svg";
import defaultContour from "../assets/insurance/contour.svg";
import mainDefault from "../assets/insurance/mainImg.svg";

import r1 from "../assets/insurance/img1.svg";
import r2 from "../assets/insurance/img2.svg";
import r3 from "../assets/insurance/img3.svg";
import r4 from "../assets/insurance/img4.svg";
import r5 from "../assets/insurance/img5.svg";
import r6 from "../assets/insurance/img6.svg";

type XY = { x: number; y: number };

type Props = {
  size?: number;
  duration?: number;
  loop?: boolean;

  circleSrc?: string;
  contourSrc?: string;
  className?: string;


  circleScale?: number;
  contourScale?: number;
  mainScale?: number;
  ringIconScale?: number;

  circlePx?: number;
  contourPx?: number;
  mainPx?: number;
  ringIconWidthsPx?: number[];

  mainSrc?: string;
  ringSources?: string[];

  ringPositions?: XY[];
  ringDelays?: number[]; 

  ringAngles?: number[];
  ringRadii?: number[];
  ringNudgeRad?: number[]; 
  ringNudgeTan?: number[];
  ringRadius?: number; 
  ringStartAngle?: number;
  ringStagger?: number;
};

const InsuranceIntro: React.FC<Props> = ({
  size = 520,
  duration = 5.4,
  loop = false,

  circleSrc = defaultCircle,
  contourSrc = defaultContour,
  className,

  circleScale = 0.66,
  contourScale = 1.4,
  mainScale = 0.48,
  ringIconScale = 0.19,

  circlePx,
  contourPx,
  mainPx,
  ringIconWidthsPx,

  mainSrc = mainDefault,
  ringSources = [r1, r2, r3, r4, r5, r6].filter(Boolean),

  ringPositions,
  ringDelays,

  ringAngles,
  ringRadii,
  ringNudgeRad,
  ringNudgeTan,
  ringRadius = 0.74,
  ringStartAngle = -90,
  ringStagger = 0.16,
}) => {
  const effCircleScale = circlePx ? circlePx / size : circleScale;
  const effContourScale = contourPx ? contourPx / size : contourScale;
  const effMainScale = mainPx ? mainPx / size : mainScale;

  const style: React.CSSProperties & Record<string, string> = {
    "--ia-size": `${size}px`,
    "--ia-duration": `${duration}s`,

    "--ia-main-ox": "12px",
    "--ia-main-oy": "-12px",

    "--ia-iterations": loop ? "infinite" : "1",

    "--ia-circle-scale": String(effCircleScale),
    "--ia-contour-scale": String(effContourScale),
    "--ia-main-scale": String(effMainScale),

    "--ia-contour-delay": `${duration * 0.45}s`,
    "--ia-main-delay": `${duration * 0.55}s`,
    "--ia-piece-dur": `${duration * 0.55}s`,
    "--ia-ring-stagger": `${ringStagger}s`,

    "--ia-ring-radius": String(ringRadius),
    "--ia-ring-icon-scale": String(ringIconScale),
  };

  const ring = (ringSources || []).slice(0, 8);
  const count = ring.length;

  const useXY = Array.isArray(ringPositions) && ringPositions.length === count;
  const useManualAngles =
    Array.isArray(ringAngles) && ringAngles.length === count;

  const frac = (v?: number) =>
    typeof v === "number" ? `calc(var(--ia-size) * ${v})` : "0px";

  return (
    <div className={`insurance-intro ${className ?? ""}`} style={style}>
      <img
        className="insurance-intro__contour"
        src={contourSrc}
        alt=""
        draggable={false}
      />

      <img
        className="insurance-intro__circle"
        src={circleSrc}
        alt=""
        draggable={false}
      />

      {mainSrc && (
        <img
          className="insurance-intro__main"
          src={mainSrc}
          alt=""
          draggable={false}
        />
      )}

      {count > 0 && (
        <div className="insurance-intro__ring">
          {ring.map((src, i) => {
            const perIconScale =
              Array.isArray(ringIconWidthsPx) && ringIconWidthsPx[i] != null
                ? ringIconWidthsPx[i]! / size
                : undefined;

            if (useXY) {
              const p = (ringPositions as XY[])[i];
              const delaySec =
                Array.isArray(ringDelays) && ringDelays[i] != null
                  ? (ringDelays[i] as number)
                  : duration * 0.75 + i * ringStagger;

              const itemStyle: React.CSSProperties & Record<string, string> = {
                left: `${p.x}%`,
                top: `${p.y}%`,
                "--ia-delay": `${delaySec}s`,
                ...(perIconScale != null
                  ? { "--ia-icon-scale": String(perIconScale) }
                  : {}),
              };

              return (
                <img
                  key={`xy-${i}`}
                  className="insurance-intro__ringItemXY"
                  src={src}
                  alt=""
                  draggable={false}
                  style={itemStyle}
                />
              );
            }

            const angle = useManualAngles
              ? (ringAngles as number[])[i]
              : ringStartAngle + (360 / count) * i;

            const rad =
              Array.isArray(ringRadii) && ringRadii[i] != null
                ? (ringRadii[i] as number)
                : ringRadius;

            const delaySec =
              Array.isArray(ringDelays) && ringDelays[i] != null
                ? (ringDelays[i] as number)
                : duration * 0.75 + i * ringStagger;

            const nudgeR = Array.isArray(ringNudgeRad)
              ? ringNudgeRad[i]
              : undefined;
            const nudgeT = Array.isArray(ringNudgeTan)
              ? ringNudgeTan[i]
              : undefined;

            const itemStyle: React.CSSProperties & Record<string, string> = {
              "--ia-angle": `${angle}deg`,
              "--ia-delay": `${delaySec}s`,
              "--ia-radius": String(rad),
              "--ia-nudge-r": frac(nudgeR),
              "--ia-nudge-t": frac(nudgeT),
              ...(perIconScale != null
                ? { "--ia-icon-scale": String(perIconScale) }
                : {}),
            };

            return (
              <img
                key={`polar-${i}`}
                className="insurance-intro__ringItem"
                src={src}
                alt=""
                draggable={false}
                style={itemStyle}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default InsuranceIntro;
