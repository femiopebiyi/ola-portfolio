import SkillCard from "./SkillCard";
import "../styling/skills.css";
import figmaIcon from "../assets/figma.png";
import adobeXdIcon from "../assets/adobexd.png";
import photoshopIcon from "../assets/photoshop.png";
import illustratorIcon from "../assets/illustrator.png";
import premiereIcon from "../assets/premier.png";

export default function Skills() {
  return (
    <div className="skills-container">
      <SkillCard percentage={100} skillName="Figma" iconSrc={figmaIcon} />
      <SkillCard percentage={100} skillName="Adobe XD" iconSrc={adobeXdIcon} />
      <SkillCard
        percentage={85}
        skillName="Adobe Photoshop"
        iconSrc={photoshopIcon}
      />
      <SkillCard
        percentage={60}
        skillName="Adobe Illustrator"
        iconSrc={illustratorIcon}
      />
      <SkillCard
        percentage={70}
        skillName="Adobe Premiere"
        iconSrc={premiereIcon}
      />
    </div>
  );
}
