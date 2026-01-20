import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  hasDropdown: boolean;
}

export interface FeaturePoint {
  id: number;
  text: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant: 'primary' | 'outline' | 'ghost' | 'whatsapp';
  className?: string;
  icon?: LucideIcon;
  onClick?: () => void;
}