// Added React import to fix "Cannot find namespace 'React'" error when using React.ReactNode
import React from 'react';

export interface NavItem {
  id: string;
  icon: React.ReactNode;
  label: string;
}

export interface ChatPreview {
  id: string;
  name: string;
  message: string;
  time: string;
  status: 'Solved' | 'Expired' | 'Pending';
  avatar: string;
}