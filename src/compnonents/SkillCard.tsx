import "../styling/skillcard.css";

interface SkillCardProps {
  percentage: number;
  skillName: string;
  iconSrc: string;
}

export default function SkillCard({
  percentage,
  skillName,
  iconSrc,
}: SkillCardProps) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);

  return (
    <div className="skill-card">
      <div className="progress-ring">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle
            className="progress-ring-circle-bg"
            cx="60"
            cy="60"
            r={radius}
          />
          <circle
            className="progress-ring-circle"
            cx="60"
            cy="60"
            r={radius}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: offset,
            }}
          />
        </svg>
        <div className="skill-icon">
          <img src={iconSrc} alt={skillName} />
        </div>
      </div>
      <div className="skill-percentage">{percentage}%</div>
      <p className="skill-name">{skillName}</p>
    </div>
  );
}
