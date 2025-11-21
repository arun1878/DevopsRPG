import React, { useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { CheckCircle2, Lock, Shield, Trophy, Target } from 'lucide-react';

const CustomNode = ({ data }) => {
  const { label, category, status, isPath } = data;
  
  // Status: 'locked', 'unlocked', 'completed'
  // Category: 'foundation', 'skill', 'certification', 'role'
  // isPath: boolean (part of the current pathfinder route)

  const getIcon = () => {
    switch (category) {
      case 'role': return <Trophy className="w-6 h-6" />;
      case 'certification': return <Shield className="w-6 h-6" />;
      case 'foundation': return <Target className="w-6 h-6" />;
      default: return <CheckCircle2 className="w-6 h-6" />;
    }
  };

  const getStatusClasses = () => {
    if (status === 'completed') return 'bg-rpg-completed border-rpg-accent shadow-[0_0_15px_rgba(233,69,96,0.6)]';
    if (status === 'unlocked') return 'bg-rpg-unlocked border-blue-500 hover:shadow-[0_0_10px_rgba(59,130,246,0.5)]';
    return 'bg-rpg-locked border-gray-600 opacity-60 grayscale';
  };
  
  const getPathClasses = () => {
      if (isPath && status !== 'completed') return 'ring-4 ring-yellow-400 ring-opacity-70 animate-pulse';
      return '';
  };

  return (
    <div className={`p-4 rounded-lg border-2 shadow-lg min-w-[180px] text-center transition-all duration-300 ${getStatusClasses()} ${getPathClasses()}`}>
      <Handle type="target" position={Position.Top} className="!bg-gray-400 !w-3 !h-3" />
      
      <div className="flex flex-col items-center gap-2 text-white">
        <div className="mb-1 relative">
          {status === 'locked' ? <Lock className="w-6 h-6 text-gray-400" /> : getIcon()}
          {isPath && status !== 'completed' && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
          )}
        </div>
        <div className="font-bold text-sm">{label}</div>
        <div className="text-[10px] uppercase tracking-wider opacity-80">{category}</div>
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-gray-400 !w-3 !h-3" />
    </div>
  );
};

export default CustomNode;
