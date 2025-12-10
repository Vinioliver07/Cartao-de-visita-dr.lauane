import { LucideIcon } from 'lucide-react';

export interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  href: string;
  delay: number;
}

export interface SocialLinkProps {
  icon: LucideIcon;
  href: string;
}

export interface HighlightCardProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  actionText: string;
  actionHref: string;
}