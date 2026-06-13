import React from 'react';
import * as Icons from 'lucide-react';

const SteeringWheel = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v7" />
    <path d="M12 15v7" />
    <path d="M2 12h7" />
    <path d="M15 12h7" />
  </svg>
);

const Icon = ({ name, size = 24, className = "" }) => {
  if (name === 'steering-wheel') {
    return <SteeringWheel size={size} className={className} />;
  }

  // Convert kebab-case to PascalCase
  const pascalName = name
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  const LucideIcon = Icons[pascalName] || Icons.HelpCircle;

  return <LucideIcon size={size} className={className} />;
};

export default Icon;
