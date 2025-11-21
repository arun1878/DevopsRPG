# Sub-Topics Feature Guide

## 🎯 Overview

Each skill now has **sub-topics** that can be individually tracked and completed. This allows for more granular progress tracking within each skill.

## ✨ New Features

### 1. **Sub-Topics for Each Skill**
- Every skill now has a list of sub-topics (e.g., "Linux Fundamentals" has 8 topics)
- Topics are specific learning objectives within each skill
- Example: "Linux Fundamentals" includes:
  - File System Hierarchy
  - File Permissions (chmod, chown)
  - Command Line Interface (CLI)
  - And 5 more...

### 2. **Topic Panel Modal**
- Click any skill node to open the **Topic Panel**
- Shows all sub-topics for that skill
- Displays progress bar (X/Y topics completed)
- Click individual topics to mark them complete/incomplete

### 3. **Progress Indicators**
- Skill nodes show progress bars when topics are partially completed
- Displays "X/Y topics" on the node
- Visual feedback shows how close you are to completing the skill

### 4. **Smart Completion Logic**
- A skill is only marked as "completed" when **ALL** its topics are checked
- You can partially complete skills (some topics done, some not)
- The skill node turns red (completed) only when 100% of topics are done

## 🎮 How to Use

### Step 1: Click a Skill Node
- Click any skill node in the graph
- The Topic Panel modal will open

### Step 2: View Topics
- See all sub-topics listed in the panel
- Check the progress bar at the top
- Read the description of each topic

### Step 3: Mark Topics Complete
- Click on any topic to toggle its completion status
- Completed topics show a checkmark and are crossed out
- Incomplete topics show a circle

### Step 4: Track Progress
- Watch the progress bar update as you complete topics
- The skill node in the graph shows "X/Y topics" when partially complete
- When all topics are done, the skill automatically becomes "completed" (red)

### Step 5: Close the Panel
- Click the X button in the top-right
- Or click outside the modal

## 📊 Example: Linux Fundamentals

**Topics included:**
1. File System Hierarchy
2. File Permissions (chmod, chown)
3. Command Line Interface (CLI)
4. Package Management (apt, yum)
5. Process Management (ps, top, kill)
6. Text Processing (grep, sed, awk)
7. Shell Environment Variables
8. SSH and Remote Access

**Progress tracking:**
- Complete 0/8 → Skill stays unlocked (blue)
- Complete 4/8 → Skill shows "4/8 topics" with progress bar
- Complete 8/8 → Skill becomes completed (red)

## 🔧 Technical Details

### Data Structure
Each skill node now includes a `topics` array:
```javascript
{
  id: 'linux',
  data: {
    label: 'Linux Fundamentals',
    topics: [
      'File System Hierarchy',
      'File Permissions (chmod, chown)',
      // ... more topics
    ]
  }
}
```

### State Management
- `completedTopics`: Object tracking which topics are completed
- Topic IDs format: `{skillId}-topic-{index}`
- Example: `linux-topic-0`, `linux-topic-1`, etc.

### Completion Logic
```javascript
// Skill is completed only when ALL topics are done
const allTopicsDone = topics.every(topic => completedTopics[topicId]);
if (allTopicsDone) {
  // Mark skill as completed
}
```

## 🎨 UI Components

### TopicPanel Component
- Modal overlay with skill details
- Scrollable topic list
- Progress visualization
- Click-to-toggle functionality

### CustomNode Updates
- Shows progress bar when topics exist
- Displays "X/Y topics" text
- Visual indicator of partial completion

## 📝 Adding More Topics

To add topics to a skill, edit `src/data/skills.js`:

```javascript
{
  id: 'your-skill-id',
  data: {
    label: 'Your Skill Name',
    topics: [
      'Topic 1',
      'Topic 2',
      'Topic 3',
      // Add more topics here
    ]
  }
}
```

## 🚀 Benefits

1. **Granular Tracking**: Track progress within each skill
2. **Better Learning Path**: Break down complex skills into manageable chunks
3. **Visual Feedback**: See exactly what you've mastered
4. **Motivation**: Progress bars encourage completion
5. **Flexibility**: Work on topics at your own pace

## 💡 Tips

- **Start with foundations**: Complete all topics in "CS Basics" and "Linux Fundamentals" first
- **Use pathfinder**: Select a target role to see which topics are most important
- **Track your progress**: The progress bar helps you see how close you are
- **Review completed topics**: Click on completed skills to review what you've learned

## 🔄 Reset Behavior

When you click "Reset Progress":
- All completed skills are reset
- All completed topics are cleared
- Only "CS Basics" and "Linux Fundamentals" remain completed (but their topics are reset)

---

**Note**: Skills without topics (if any) can still be toggled directly by clicking the node, just like before.

