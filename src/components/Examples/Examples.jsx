import { EXAMPLES } from "../../data";
import TabButton from "../TabButton/TabButton";
import { useState } from "react";
import "./Examples.css";
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";

export default function examples() {
  const [tabContent, setTabContent] = useState();
  function handleClick(selectedButton) {
    // selectedButton => 'components', 'jsx', 'props', 'state'
    const newTabContent = selectedButton;
    setTabContent(newTabContent);
  }

  return (
    <Section id="examples" title="Examples">
      {/* menu en HTML es usado para crear una lista de botones*/}
      <Tabs
        // buttonsContainer="menu" // Si se quiere usar un custom component se llamaria {Section}
        buttons={
          <>
            <TabButton
              isSelected={tabContent === "components"}
              onClick={() => handleClick("components")}
            >
              Components
            </TabButton>
            <TabButton
              isSelected={tabContent === "jsx"}
              onClick={() => handleClick("jsx")}
            >
              JSX
            </TabButton>
            <TabButton
              isSelected={tabContent === "props"}
              onClick={() => handleClick("props")}
            >
              Props
            </TabButton>
            <TabButton
              isSelected={tabContent === "state"}
              onClick={() => handleClick("state")}
            >
              State
            </TabButton>
          </>
        }
      >
        {!tabContent ? (
          <p>Please select a topic.</p>
        ) : (
          <div id="tab-content">
            <h3>{EXAMPLES[tabContent].title}</h3>
            <p>{EXAMPLES[tabContent].description}</p>
            <pre>
              <code>{EXAMPLES[tabContent].code}</code>
            </pre>
          </div>
        )}
      </Tabs>
    </Section>
  );
}
