import React from 'react';
import { Button } from '@/components/ui/button';

interface PublicHeaderProps {
  onLoginClick: () => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({ onLoginClick }) => {
  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold text-primary">Hospital Monporto</h1>
      </div>
      
      <Button onClick={onLoginClick}>
        Acessar Intranet
      </Button>
    </header>
  );
};