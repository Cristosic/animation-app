import InsuranceIntro from "./components/InsuranceIntro";

import main from "./assets/insurance/mainImg.svg";
import a from "./assets/insurance/img1.svg";
import b from "./assets/insurance/img2.svg";
import c from "./assets/insurance/img3.svg";
import d from "./assets/insurance/img4.svg";
import e from "./assets/insurance/img5.svg";
import f from "./assets/insurance/img6.svg";

export default function App() {
  const base = 0.75 * 5.4;
  const step = 0.18;

  return (
    <div
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "100vh",
      }}
    >
      <InsuranceIntro
        size={568}
        duration={4.4}
        mainSrc={main}
        circlePx={284}
        contourPx={568}
        mainPx={233}
        ringIconWidthsPx={[206, 184, 150, 176, 161, 150]}
        ringSources={[c, d, e, f, a, b]}
        ringPositions={[
          { x: 51, y: 7 },
          { x: 88, y: 26 },
          { x: 86, y: 68 },
          { x: 50, y: 86 },
          { x: 15, y: 63 },
          { x: 12, y: 28 },
        ]}
        ringDelays={[
          base + 2 * step,
          base + 3 * step,
          base + 4 * step,
          base + 5 * step,
          base + 0 * step,
          base + 1 * step,
        ]}
      />
    </div>
  );
}
