import React, { useCallback, useEffect } from 'react';
import ReactFlow, {
  useNodesState,
  useEdgesState,
  addEdge,
  ConnectionLineType,
  Background,
  Controls,
  MiniMap
} from 'reactflow';
import 'reactflow/dist/style.css';
import dagre from 'dagre';
import CustomNode from './CustomNode';
import { skillTreeNodes, skillTreeEdges } from '../data/skills';

// Layout helper using dagre
const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 200;
const nodeHeight = 150;

const getLayoutedElements = (nodes, edges, direction = 'TB') => {
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    node.targetPosition = 'top';
    node.sourcePosition = 'bottom';

    // We are shifting the dagre node position (anchor=center center) to the top left
    // so it matches the React Flow node anchor point (top left).
    node.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    };

    return node;
  });

  return { nodes, edges };
};

// Map all node types to the CustomNode component
const mappedNodeTypes = {
  default: CustomNode, // Fallback
};
skillTreeNodes.forEach(node => {
  mappedNodeTypes[node.type || 'default'] = CustomNode; 
});


// Initial layout
const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
  skillTreeNodes,
  skillTreeEdges
);

const SkillTree = ({ completedSkills, onNodeClick, path, completedTopics }) => {
    
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

  // Calculate topic progress for a node
  const getTopicProgress = (node) => {
    const topics = node.data?.topics || [];
    if (topics.length === 0) return null;
    
    const completedCount = topics
      .map((_, index) => `${node.id}-topic-${index}`)
      .filter(topicId => completedTopics?.[topicId])
      .length;
    
    return {
      completed: completedCount,
      total: topics.length
    };
  };

  // Update nodes when completedSkills or path changes
  useEffect(() => {
    setNodes((nds) => {
        // If we have existing nodes state, we can try to preserve positions if they were draggable,
        // but here we are using auto-layout so strictly regenerating state is fine.
        
        return layoutedNodes.map((node) => {
            const isCompleted = completedSkills.includes(node.id);
            const parents = skillTreeEdges
            .filter(e => e.target === node.id)
            .map(e => e.source);
            
            const isUnlocked = parents.length === 0 || parents.every(p => completedSkills.includes(p));
            const isPath = path && path.includes(node.id);
            const topicProgress = getTopicProgress(node);

            let status = 'locked';
            if (isCompleted) status = 'completed';
            else if (isUnlocked) status = 'unlocked';

            return {
            ...node,
            type: 'default', // Using a single custom node type for simplicity
            data: { ...node.data, status, isPath, topicProgress }
            };
        });
    });

    setEdges((eds) => 
        layoutedEdges.map(edge => {
            // Highlight edges that are part of the path
            // Edge is in path if both source and target are in path
            const isPathEdge = path && path.includes(edge.source) && path.includes(edge.target);
            
            return {
                ...edge,
                animated: isPathEdge,
                style: { 
                    stroke: isPathEdge ? '#FACC15' : '#4b5563', 
                    strokeWidth: isPathEdge ? 3 : 1,
                    opacity: isPathEdge ? 1 : 0.5
                }
            };
        })
    );

  }, [completedSkills, path, completedTopics, setNodes, setEdges]);

  return (
    <div className="h-full w-full bg-rpg-dark">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={mappedNodeTypes}
        onNodeClick={(_, node) => onNodeClick(node)}
        fitView
        attributionPosition="bottom-right"
      >
        <Background color="#16213e" gap={20} size={1} />
        <Controls className="bg-rpg-panel border-rpg-unlocked text-white fill-white" />
        <MiniMap 
            className="bg-rpg-panel border-2 border-rpg-unlocked rounded"
            maskColor="rgba(26, 26, 46, 0.7)"
            nodeStrokeColor={(n) => {
                if (n.data.status === 'completed') return '#e94560';
                if (n.data.status === 'unlocked') return '#0f3460';
                return '#533483';
            }} 
            nodeColor={(n) => {
                if (n.data.status === 'completed') return '#e94560';
                if (n.data.status === 'unlocked') return '#0f3460';
                return '#533483';
            }} 
        />
      </ReactFlow>
    </div>
  );
};

export default SkillTree;
