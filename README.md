# Dining Philosophers Problem – Academic Project Website

A professional, modern, and interactive academic project website that demonstrates the Dining Philosophers Problem and its solutions using Resource Hierarchy and Chandy-Misra algorithms.

## 🎓 Project Overview

This website is designed for an Operating Systems Mini Project, providing comprehensive educational content about:
- The classical Dining Philosophers synchronization problem
- Deadlock and starvation prevention strategies
- Two distinct solution approaches with interactive visualizations
- Real-world applications in concurrent systems

## ✨ Features

### Educational Content
- **Problem Overview**: Clear explanation of the Dining Philosophers Problem
- **Key Concepts**: Deadlock, starvation, mutual exclusion, and circular wait
- **Solution 1**: Resource Hierarchy approach with step-by-step visualization
- **Solution 2**: Chandy-Misra distributed algorithm with token passing
- **Comparison**: Detailed comparison table of both solutions
- **OS Concepts**: Multithreading, synchronization, and distributed algorithms
- **Learning Outcomes**: What students gain from this project

### Interactive Features
- **Animated Visualizations**: Real-time philosopher state transitions
- **Simulation Controls**: Play, pause, and reset for both algorithms
- **Message Logging**: Track token passing in Chandy-Misra simulation
- **Statistics Panel**: Monitor meals eaten, wait times, and fairness
- **Smooth Animations**: Professional scroll effects and transitions

### Design Highlights
- **Modern Aesthetics**: Clean, academic design with vibrant gradients
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Accessibility**: WCAG compliant with keyboard navigation support
- **Performance**: Optimized animations and efficient rendering

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No build tools or dependencies required!

### Running the Website

1. **Navigate to the project directory:**
   ```bash
   cd /Users/ayushranjan/.gemini/antigravity/scratch/dining-philosophers
   ```

2. **Open in browser:**
   ```bash
   open index.html
   ```
   
   Or simply double-click `index.html` in Finder.

3. **For local development server (optional):**
   ```bash
   python3 -m http.server 8000
   ```
   Then visit: http://localhost:8000

## 📁 Project Structure

```
dining-philosophers/
├── index.html          # Main HTML structure with all sections
├── styles.css          # Complete styling with design system
├── script.js           # Interactive simulations and animations
└── README.md           # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: Deep academic blue (#1e3a8a)
- **Secondary**: Vibrant teal (#14b8a6)
- **Accent**: Warm orange (#f59e0b)
- **State Colors**:
  - Thinking: Gray (#94a3b8)
  - Hungry: Yellow (#fbbf24)
  - Eating: Green (#22c55e)

### Typography
- **Headings**: Outfit (Google Fonts)
- **Body**: Inter (Google Fonts)
- **Code**: Fira Code (Google Fonts)

## 🔧 Technical Implementation

### Resource Hierarchy Simulation
- Implements fixed fork ordering (lower-numbered fork first)
- Prevents circular wait condition
- Visual state transitions: Thinking → Hungry → Eating

### Chandy-Misra Simulation
- Token-based distributed algorithm
- Clean and dirty fork states
- Message-based request/release protocol
- Guarantees fairness and prevents starvation

### JavaScript Architecture
- Object-oriented simulation classes
- Intersection Observer for scroll animations
- Event-driven state management
- Accessible keyboard controls

## 📊 Sections Included

1. **Hero Section**: Project introduction with animated philosophers
2. **Problem Overview**: Explanation with glossary of key terms
3. **Real-World Problem**: Deadlock scenarios and analogies
4. **Resource Hierarchy Solution**: Algorithm explanation and visualization
5. **Chandy-Misra Solution**: Distributed approach with token passing
6. **Architecture**: System design and implementation details
7. **Comparison**: Side-by-side analysis of both solutions
8. **Visualization**: Interactive simulations with statistics
9. **Key OS Concepts**: Multithreading, synchronization, deadlock avoidance
10. **Learning Outcomes**: Educational value and real-world applications
11. **Footer**: Academic disclaimer and project metadata

## 🎯 Learning Objectives

After exploring this project, students will understand:
- Classical synchronization problems in operating systems
- Deadlock prevention strategies
- Distributed algorithm design
- Thread synchronization mechanisms
- Trade-offs between different solution approaches

## 🌟 Best Practices Demonstrated

- **SEO Optimization**: Proper meta tags and semantic HTML
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Performance**: GPU-accelerated animations, debounced scroll events
- **Responsive Design**: Mobile-first approach with breakpoints
- **Code Quality**: Clean, well-documented, maintainable code

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Academic Use

This project is created for educational purposes as part of an Operating Systems course. It demonstrates:
- Process synchronization concepts
- Deadlock and starvation prevention
- Concurrent programming challenges
- Real-world system design principles

## 📝 Customization

### Adding Your Information
Edit the footer section in `index.html`:
```html
<div class="footer-section">
    <h3>Project Details</h3>
    <ul>
        <li>Course: Operating Systems</li>
        <li>Student: Your Name</li>
        <li>Roll No: Your Roll Number</li>
        <li>Semester: Your Semester</li>
    </ul>
</div>
```

### Adjusting Simulation Speed
In `script.js`, modify the interval timings:
```javascript
// Resource Hierarchy (default: 2000ms)
this.intervalId = setInterval(() => {
    this.step();
}, 2000);

// Chandy-Misra (default: 2500ms)
this.intervalId = setInterval(() => {
    this.step();
}, 2500);
```

## 🚀 Deployment

### GitHub Pages
1. Create a GitHub repository
2. Push the project files
3. Enable GitHub Pages in repository settings
4. Access at: `https://yourusername.github.io/dining-philosophers`

### Netlify
1. Drag and drop the project folder to Netlify
2. Instant deployment with custom domain support

## 📖 References

- Dijkstra, E. W. (1971). "Hierarchical ordering of sequential processes"
- Chandy, K. M., & Misra, J. (1984). "The drinking philosophers problem"
- Operating Systems: Three Easy Pieces (OSTEP)
- Modern Operating Systems by Andrew S. Tanenbaum

## 🤝 Contributing

This is an academic project, but suggestions for improvements are welcome:
- Report issues or bugs
- Suggest additional visualizations
- Improve accessibility features
- Enhance documentation

## 📄 License

This project is created for academic purposes. Feel free to use it as a reference for your own learning.

## 🙏 Acknowledgments

- Google Fonts for typography
- Modern web design principles
- Operating Systems course materials
- Classical computer science literature

---

**Created with ❤️ for Operating Systems Education**

*Viva-ready • Faculty-friendly • Student-focused*
