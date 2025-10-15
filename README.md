# Copilot Learn - Interactive Prototype

An enhanced GitHub Copilot concept focused on active learning and skill development for programmers.

## 📚 Academic Context

This prototype was developed as part of the **Final Assignment** for the course:

**HTI.210 - Psychology in Human-Technology Interaction**  
**Tampere University, 2025**

The project explores how AI coding assistants can be redesigned to promote active learning rather than passive code acceptance, addressing concerns about developer skill development in the age of AI-assisted programming.

## 🎯 Project Overview

**Copilot Learn** reimagines GitHub Copilot with a learning-first approach, helping developers understand *why* certain patterns are better while they code. Instead of just accepting suggestions, developers receive contextual learning moments that build their expertise over time.

### Core Concept

Current AI coding assistants often create an "illusion of competence". This means that developers can produce code without fully understanding it. Copilot Learn addresses this by:

- **Non-intrusive Learning Indicators**: Green animated underlines highlight learning opportunities
- **Contextual Explanations**: Detailed reasoning behind better patterns and practices
- **Progress Tracking**: Dashboard to visualize learning journey across different categories
- **Customizable Experience**: Settings to adjust learning frequency and focus areas

## 🖥️ Prototype Screens

### Screen 1: Code Editor with Learning Moment
- VS Code-style interface with syntax highlighting
- Hoverable green underlines indicating learning opportunities
- Quick-access tooltip with brief explanation and action buttons

### Screen 2: Expanded Learning Card
- Side-by-side code comparison (before/after)
- Detailed "Why This Matters" explanations
- Related learning resources and practice opportunities
- Encourages deeper engagement with patterns

### Screen 3: Learning Dashboard
- Statistics on patterns learned and progress metrics
- Category-based progress visualization (Syntax, Patterns, Performance, Security)
- Recent learning moments with timestamps
- Interactive quiz section for knowledge reinforcement

### Screen 4: Settings & Preferences
- **Learning Modes**: Learner, Balanced, or Expert
- **Topic Selection**: Choose focus areas (syntax, patterns, security, etc.)
- **Notification Controls**: Customize frequency and timing
- **Do Not Disturb**: Pause during debugging or live coding sessions

## 🎨 Features

- ✅ **Interactive Navigation** between all four screens
- ✅ **VS Code Dark Theme** for authentic IDE experience
- ✅ **Animated Elements** (progress bars, gentle pulse effects)
- ✅ **Custom Scrollbar** styled to match VS Code
- ✅ **Hover Effects** and tooltips for enhanced interactivity
- ✅ **Notification System** for user feedback
- ✅ **Fully Responsive** layout

## 🛠️ Technologies Used

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling, animations, and custom scrollbar
- **Vanilla JavaScript** - Interactivity and state management
- **No external dependencies** - Lightweight and fast

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Running the Prototype

1. Clone this repository:
```bash
git clone <repository-url>
cd copilot-learn-prototype
```

2. Open `index.html` in your web browser:
```bash
# On Linux/Mac
open index.html

# Or simply double-click the index.html file
```

3. Navigate through the four screens using the top navigation bar

## 📖 Learning Psychology Principles

This prototype is grounded in established learning theory:

- **Active vs. Passive Learning**: Promotes engagement over acceptance
- **Metacognition**: Helps developers understand their learning process
- **Scaffolding**: Gradual support that adapts to skill level
- **Zone of Proximal Development**: Learning just beyond current ability
- **Spacing Effect**: Distributed learning over time
- **Elaborative Rehearsal**: Connecting new patterns to existing knowledge

## 🎓 User Testing Tasks

This prototype is designed for user testing with the following tasks:

1. **Discover Learning Moment**: Hover over underlined code and interact with tooltip
2. **Explore Detailed Explanation**: Navigate to expanded learning card
3. **Review Progress**: Check learning dashboard for statistics and history
4. **Customize Settings**: Adjust learning mode and preferences

## 📝 Project Structure

```
copilot-learn-prototype/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Design Goals

1. **Non-intrusive**: Learning suggestions don't interrupt flow
2. **Contextual**: Explanations are specific and actionable
3. **Progressive**: Adapts to user's skill level and preferences
4. **Motivating**: Gamification elements encourage continued learning
5. **Professional**: Maintains VS Code's familiar aesthetic

## Disclaimer

AI coding assistant, GitHub Copilot with Claude Sonnet 4.5 as its underlying model, was used to generate initial drafts and ideas for this prototype. All content has been reviewed and refined to ensure accuracy and alignment with project goals and my original vision.

---

**Note**: This is a high-fidelity interactive prototype for demonstration and user testing purposes. It is not a functional VS Code extension, but rather a proof-of-concept for the Copilot Learn idea.
