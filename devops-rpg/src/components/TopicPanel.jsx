import React from 'react';
import { X, CheckCircle2, Circle } from 'lucide-react';

const TopicPanel = ({ skill, completedTopics, onToggleTopic, onClose }) => {
  const topics = skill?.data?.topics || [];
  const totalTopics = topics.length;
  const completedCount = topics
    .map((_, index) => `${skill?.id}-topic-${index}`)
    .filter(topicId => completedTopics?.[topicId])
    .length;
  const progress = totalTopics > 0 ? (completedCount / totalTopics) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-rpg-panel border-2 border-rpg-accent rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-rpg-dark p-4 border-b border-rpg-accent flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-rpg-accent">{skill?.data?.label}</h2>
            <p className="text-sm text-gray-400 mt-1">{skill?.data?.description}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-rpg-dark rounded"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="p-4 bg-rpg-dark border-b border-gray-700">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-300">Progress</span>
            <span className="text-sm font-bold text-white">
              {completedCount} / {totalTopics} topics completed
            </span>
          </div>
          <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden border border-gray-600">
            <div
              className="bg-gradient-to-r from-blue-600 to-rpg-accent h-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Topics List */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <h3 className="text-lg font-bold text-white mb-4">Topics to Master</h3>
          <div className="space-y-2">
            {topics.map((topic, index) => {
              const topicId = `${skill?.id}-topic-${index}`;
              const isCompleted = completedTopics?.[topicId] || false;

              return (
                <div
                  key={topicId}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all cursor-pointer ${
                    isCompleted
                      ? 'bg-rpg-completed bg-opacity-20 border-rpg-accent'
                      : 'bg-rpg-dark border-gray-700 hover:border-gray-600'
                  }`}
                  onClick={() => onToggleTopic(topicId)}
                >
                  <div className="flex-shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-rpg-accent" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                  <span
                    className={`flex-1 text-sm ${
                      isCompleted ? 'text-gray-300 line-through' : 'text-white'
                    }`}
                  >
                    {topic}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-rpg-dark border-t border-gray-700">
          <p className="text-xs text-gray-400 text-center">
            Click on topics to mark them as completed. The skill will be completed when all topics are checked.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TopicPanel;

