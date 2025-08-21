// App.tsx
import InsuranceIntro from "./components/InsuranceIntro";

import main from "./assets/insurance/mainImg.svg";
import a from "./assets/insurance/img1.svg";
import b from "./assets/insurance/img2.svg";
import c from "./assets/insurance/img3.svg";
import d from "./assets/insurance/img4.svg";
import e from "./assets/insurance/img5.svg";
import f from "./assets/insurance/img6.svg";

export default function App() {
  const D = 4.4;
  const base = 0.75 * D;
  const step = 0.18;

  const ringDelays = [
    base + 2 * step, // index 0: c (3rd to appear)
    base + 3 * step, // index 1: d (4th)
    base + 4 * step, // index 2: e (5th)
    base + 5 * step, // index 3: f (6th)
    base + 0 * step, // index 4: a (1st)
    base + 1 * step, // index 5: b (2nd)
  ];

  return (
    <div style={{ display: "grid", placeItems: "center", minHeight: "100vh" }}>
      <InsuranceIntro
        size={568}
        duration={D}
        mainSrc={main}
        circlePx={284}
        contourPx={568}
        mainPx={233}
        ringIconWidthsPx={[206, 184, 150, 176, 161, 150]}
        ringSources={[c, d, e, f, a, b]}
        ringPositions={[
          { x: 51, y: 7 }, // top
          { x: 88, y: 26 }, // top-right
          { x: 86, y: 68 }, // right
          { x: 50, y: 86 }, // bottom
          { x: 15, y: 63 }, // left-bottom (appear first)
          { x: 12, y: 28 }, // left-top (second)
        ]}
        ringDelays={ringDelays}
      />
    </div>
  );
}
