import React, { useState } from 'react';
import SkillTree from './components/SkillTree';
import TopicPanel from './components/TopicPanel';
import { skillTreeEdges, skillTreeNodes } from './data/skills';
import { Swords, Map, BookOpen, RotateCcw } from 'lucide-react';

function App() {
  const [completedSkills, setCompletedSkills] = useState(['cs-basics', 'linux']);
  const [targetNode, setTargetNode] = useState(null);
  const [path, setPath] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [completedTopics, setCompletedTopics] = useState({});

  // Check if all topics for a skill are completed
  const areAllTopicsCompleted = (nodeId) => {
    const skill = skillTreeNodes.find(n => n.id === nodeId);
    const topics = skill?.data?.topics || [];
    if (topics.length === 0) return true; // Skills without topics are auto-completable
    
    const skillTopics = topics.map((_, index) => `${nodeId}-topic-${index}`);
    return skillTopics.every(topicId => completedTopics[topicId]);
  };

  const toggleSkill = (nodeId) => {
    // Check if unlocked
    const parents = skillTreeEdges.filter(e => e.target === nodeId).map(e => e.source);
    const isUnlocked = parents.length === 0 || parents.every(p => completedSkills.includes(p));

    if (!isUnlocked && !completedSkills.includes(nodeId)) {
        return;
    }

    // If skill has topics, open the topic panel instead of toggling directly
    const skill = skillTreeNodes.find(n => n.id === nodeId);
    if (skill?.data?.topics && skill.data.topics.length > 0) {
      setSelectedSkill(skill);
      return;
    }

    // For skills without topics, toggle directly
    if (completedSkills.includes(nodeId)) {
      setCompletedSkills(prev => prev.filter(id => id !== nodeId));
    } else {
      setCompletedSkills(prev => [...prev, nodeId]);
    }
  };

  const toggleTopic = (topicId) => {
    setCompletedTopics(prev => {
      const newTopics = { ...prev };
      if (newTopics[topicId]) {
        delete newTopics[topicId];
      } else {
        newTopics[topicId] = true;
      }
      
      // Check if all topics for the selected skill are now completed
      if (selectedSkill) {
        const allCompleted = areAllTopicsCompleted(selectedSkill.id);
        const isCurrentlyCompleted = completedSkills.includes(selectedSkill.id);
        
        if (allCompleted && !isCurrentlyCompleted) {
          setCompletedSkills(prev => [...prev, selectedSkill.id]);
        } else if (!allCompleted && isCurrentlyCompleted) {
          setCompletedSkills(prev => prev.filter(id => id !== selectedSkill.id));
        }
      }
      
      return newTopics;
    });
  };

  const getCompletedTopicsForSkill = (skillId) => {
    const skill = skillTreeNodes.find(n => n.id === skillId);
    const topics = skill?.data?.topics || [];
    return topics
      .map((_, index) => `${skillId}-topic-${index}`)
      .filter(topicId => completedTopics[topicId]);
  };

  const calculatePath = (targetId) => {
    if (!targetId) {
        setPath([]);
        setTargetNode(null);
        return;
    }

    const getParents = (id) => skillTreeEdges.filter(e => e.target === id).map(e => e.source);

    const requiredNodes = new Set();
    const queue = [targetId];
    
    while (queue.length > 0) {
        const current = queue.shift();
        if (requiredNodes.has(current)) continue;
        
        requiredNodes.add(current);
        const parents = getParents(current);
        queue.push(...parents);
    }
    
    setPath(Array.from(requiredNodes));
    setTargetNode(targetId);
  };

  const resetProgress = () => {
      if(window.confirm("Are you sure you want to reset all progress?")) {
          setCompletedSkills(['cs-basics', 'linux']);
          setPath([]);
          setTargetNode(null);
          setCompletedTopics({});
      }
  };
  
  const handleNodeClick = (node) => {
      toggleSkill(node.id);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden text-rpg-text">
      {/* Sidebar / HUD */}
      <div className="w-80 bg-rpg-panel border-r border-rpg-unlocked p-6 flex flex-col gap-6 z-10 shadow-[5px_0_15px_rgba(0,0,0,0.5)]">
        <div>
          <h1 className="text-3xl font-bold text-rpg-accent flex items-center gap-2 drop-shadow-lg">
            <Swords className="w-8 h-8" /> DevOps RPG
          </h1>
          <p className="text-sm text-gray-400 mt-2">Master the stack. Become the legend.</p>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                <Map className="w-5 h-5 text-rpg-accent" /> Quest Log
            </h2>
            <div className="space-y-6">
                <div className="bg-rpg-dark p-4 rounded border border-gray-700 shadow-inner">
                    <h3 className="font-bold text-rpg-accent mb-2">Pathfinder Mode</h3>
                    <p className="text-xs text-gray-400 mb-3">Select a target Role to highlight the optimal skill path.</p>
                    <select 
                        className="w-full bg-rpg-panel border border-gray-600 rounded p-2 text-sm text-white focus:border-rpg-accent focus:outline-none transition-colors"
                        onChange={(e) => calculatePath(e.target.value)}
                        value={targetNode || ''}
                    >
                        <option value="">-- No Active Quest --</option>
                        {skillTreeNodes.filter(n => n.data.category === 'role').map(n => (
                            <option key={n.id} value={n.id}>{n.data.label}</option>
                        ))}
                    </select>
                </div>
                
                <div className="bg-rpg-dark p-4 rounded border border-gray-700 shadow-inner">
                    <h3 className="font-bold text-blue-400 mb-2">Character Stats</h3>
                    <div className="text-sm mt-2">
                        <div className="flex justify-between mb-1">
                            <span>Level:</span>
                            <span className="font-bold text-white">{Math.floor(completedSkills.length / 3) + 1}</span>
                        </div>
                        <div className="flex justify-between mb-1">
                            <span>Skills Mastered:</span>
                            <span className="font-bold text-white">{completedSkills.length} / {skillTreeNodes.length}</span>
                        </div>
                        <div className="w-full bg-gray-800 h-3 rounded-full mt-3 overflow-hidden border border-gray-600">
                            <div 
                                className="bg-gradient-to-r from-blue-600 to-rpg-accent h-full transition-all duration-1000 ease-out"
                                style={{ width: `${(completedSkills.length / skillTreeNodes.length) * 100}%`}}
                            ></div>
                        </div>
                    </div>
                </div>

                <button 
                    onClick={resetProgress}
                    className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors mt-4"
                >
                    <RotateCcw className="w-3 h-3" /> Reset Progress
                </button>
            </div>
        </div>
        
        <div className="text-[10px] uppercase tracking-widest text-gray-600 text-center border-t border-gray-700 pt-4">
            v1.0.0 Alpha
        </div>
      </div>

      {/* Main View */}
      <div className="flex-1 relative bg-black">
        <SkillTree 
            completedSkills={completedSkills} 
            path={path}
            onNodeClick={handleNodeClick}
            completedTopics={completedTopics}
        />
        
        {/* Topic Panel Modal */}
        {selectedSkill && (
          <TopicPanel
            skill={selectedSkill}
            completedTopics={getCompletedTopicsForSkill(selectedSkill.id)}
            onToggleTopic={toggleTopic}
            onClose={() => setSelectedSkill(null)}
          />
        )}
        
        {/* HUD Overlay */}
        {targetNode && (
            <div className="absolute top-6 right-6 bg-rpg-panel bg-opacity-95 p-5 rounded-lg shadow-[0_0_20px_rgba(233,69,96,0.3)] border border-rpg-accent max-w-sm backdrop-blur-sm animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex justify-between items-start mb-2">
                     <h3 className="font-bold text-rpg-accent text-lg">Current Objective</h3>
                     <TrophyIcon className="text-yellow-400 w-5 h-5" />
                </div>
                <p className="text-sm text-white mb-2">Targeting: <strong className="text-yellow-400">{skillTreeNodes.find(n => n.id === targetNode)?.data.label}</strong></p>
                <div className="text-xs text-gray-400 flex flex-col gap-1">
                    <p>• Follow the <span className="text-yellow-400 font-bold">Gold</span> path.</p>
                    <p>• Complete blinking nodes to progress.</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}

const TrophyIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
)

export default App;
