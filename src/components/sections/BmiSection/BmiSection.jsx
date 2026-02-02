import { useMemo, useState } from "react";
import Container from "../../common/Container.jsx";
import BmiIntro from "./BmiIntro.jsx";
import BmiForm from "./BmiForm.jsx";
import BmiResult from "./BmiResult.jsx";

function getArrowLeft(bmi) {
  if (bmi < 18.5) return "12%";
  if (bmi < 25) return "36%";
  if (bmi < 30) return "58%";
  if (bmi < 35) return "80%";
  return "92%";
}

export default function BmiSection() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const bmi = useMemo(() => {
    const h = Number(height);
    const w = Number(weight);
    if (!h || !w) return null;
    const m = h / 100;
    return w / (m * m);
  }, [height, weight]);

  const arrowLeft = bmi ? getArrowLeft(bmi) : "0%";

  return (
    <section className="section">
      <Container>
        <div className="bmiGrid">
          <BmiIntro />
          <BmiForm
            height={height}
            weight={weight}
            setHeight={setHeight}
            setWeight={setWeight}
          />
          <BmiResult bmi={bmi} arrowLeft={arrowLeft} />
        </div>
      </Container>
    </section>
  );
}
