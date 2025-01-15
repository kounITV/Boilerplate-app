
import {
  UserIcon,
} from "lucide-react";

export interface NavLink {
  title: string;
  subject?: string;
  label?: string;
  href: string;
  icon: JSX.Element;
}

export interface IResources extends NavLink {
  sub?: NavLink[];
}

export const resources: IResources[] = [
  {
    title: "ຜູ້ໃຊ້ງານລະບົບ",
    subject: "user",
    href: "/user",
    icon: <UserIcon size={18} />,
  },
];

