import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

const baseSvgProps = (size: number | string) => ({
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconBrandWhatsapp: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
    <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
  </svg>
);

export const IconPhone: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
  </svg>
);

export const IconCar: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2" />
    <path d="M9 17h6" />
    <path d="M5 11h14" />
    <path d="M14 6l1 5" />
    <path d="M9 6v5" />
  </svg>
);

export const IconBike: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
    <path d="M19 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
    <path d="M12 19l0 -4l-3 -3l5 -4l3 3l1 1" />
    <path d="M12 15l-1.5 -3" />
    <path d="M17 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  </svg>
);

export const IconScooter: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M18 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M6 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M8 18h8" />
    <path d="M6 16v-12a1 1 0 0 1 1 -1h2" />
    <path d="M16 16v-4h-5" />
  </svg>
);

export const IconCalendar: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z" />
    <path d="M16 3v4" />
    <path d="M8 3v4" />
    <path d="M4 11h16" />
    <path d="M11 15h1" />
    <path d="M12 15v3" />
  </svg>
);

export const IconMapPin: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
    <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
  </svg>
);

export const IconUsers: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
    <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
  </svg>
);

export const IconGasStation: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M14 11h1a2 2 0 0 1 2 2v5" />
    <path d="M18 15h3" />
    <path d="M6 20h8a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2z" />
    <path d="M9 8h4" />
    <path d="M9 12h4" />
  </svg>
);

export const IconDashboard: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 13m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M13.45 11.55l2.05 -2.05" />
    <path d="M6.4 20a9 9 0 1 1 11.2 0z" />
  </svg>
);

export const IconSettings: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z" />
    <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  </svg>
);

export const IconPlus: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 5l0 14" />
    <path d="M5 12l14 0" />
  </svg>
);

export const IconTrash: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 7l16 0" />
    <path d="M10 11l0 6" />
    <path d="M14 11l0 6" />
    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
  </svg>
);

export const IconEdit: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
    <path d="M13.5 6.5l4 4" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5 12l5 5l10 -10" />
  </svg>
);

export const IconX: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </svg>
);

export const IconMail: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
    <path d="M3 7l9 6l9 -6" />
  </svg>
);

export const IconChevronDown: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M6 9l6 6l6 -6" />
  </svg>
);

export const IconStar: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
  </svg>
);

export const IconClock: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M12 7v5l3 3" />
  </svg>
);

export const IconPalette: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.58 9 8a4.5 4.5 0 0 1 -4.5 4.5h-2.5a1 1 0 0 0 -1 1c0 .28 .11 .53 .29 .71a1 1 0 0 1 -1.41 1.41a3.008 3.008 0 0 0 -.38 -.62a2.99 2.99 0 0 0 -2.5 -1z" />
    <path d="M7.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M11.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M16.5 9.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  </svg>
);

export const IconFilter: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5.5 5h13a1 1 0 0 1 .5 1.5l-5 5.5v5l-3 3v-8l-5 -5.5a1 1 0 0 1 .5 -1.5z" />
  </svg>
);

export const IconSearch: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
    <path d="M21 21l-6 -6" />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5 12l14 0" />
    <path d="M13 18l6 -6" />
    <path d="M13 6l6 6" />
  </svg>
);

export const IconHelpCircle: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M12 17l0 .01" />
    <path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -2.5" />
  </svg>
);

export const IconRoute: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M19 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M7 19h3a2 2 0 0 0 2 -2v-3" />
    <path d="M12 10v-3a2 2 0 0 1 2 -2h3" />
  </svg>
);

export const IconHeart: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 20l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
  </svg>
);

export const IconMenu: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 6l16 0" />
    <path d="M4 12l16 0" />
    <path d="M4 18l16 0" />
  </svg>
);

export const IconBolt: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0z" />
  </svg>
);

export const IconListDetails: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M13 5h8" />
    <path d="M13 9h5" />
    <path d="M13 15h8" />
    <path d="M13 19h5" />
    <rect x="3" y="4" width="6" height="6" rx="1" />
    <rect x="3" y="14" width="6" height="6" rx="1" />
  </svg>
);

export const IconShield: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" />
  </svg>
);

export const IconCalendarStats: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg {...baseSvgProps(size)} {...props}>
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M11.795 21h-6.795a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4" />
    <path d="M18 14v4h4" />
    <path d="M18 18m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
    <path d="M15 3v4" />
    <path d="M7 3v4" />
    <path d="M3 11h16" />
  </svg>
);
