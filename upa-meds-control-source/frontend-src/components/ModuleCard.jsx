import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const ModuleCard = ({ 
  title, 
  description, 
  icon: Icon, 
  onClick, 
  badge, 
  gradient = "from-blue-500 to-purple-600",
  isActive = false 
}) => {
  return (
    <Card 
      className={`
        border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer
        ${isActive ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
      `}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className={`p-3 rounded-lg bg-gradient-to-r ${gradient}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          {badge && (
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 font-medium">
              {badge}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-lg font-bold text-gray-900 mb-2">
          {title}
        </CardTitle>
        <p className="text-sm text-gray-600 leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export default ModuleCard;

