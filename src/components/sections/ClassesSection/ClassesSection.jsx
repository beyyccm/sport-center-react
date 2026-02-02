import { useMemo, useState } from "react";
import Container from "../../common/Container.jsx";
import SectionTitle from "../../common/SectionTitle.jsx";
import { classesData } from "../../../data/classes.js";
import ClassTabs from "./ClassTabs.jsx";
import ClassContent from "./ClassContent.jsx";

export default function ClassesSection() {
  const [active, setActive] = useState(classesData[0].key);

  const current = useMemo(
    () => classesData.find((c) => c.key === active) ?? classesData[0],
    [active]
  );

  return (
    <section id="classes" className="section">
      <Container>
        <SectionTitle
          title="OUR CLASSES"
          subtitle="Choose a class type and see details. Tabs are powered by React state (useState)."
        />
        <ClassTabs items={classesData} activeKey={active} onChange={setActive} />
        <ClassContent item={current} />
      </Container>
    </section>
  );
}
