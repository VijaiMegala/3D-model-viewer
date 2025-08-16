# 3D Model Viewer

A React-based 3D model viewer built with Vite, Three.js, and SCSS that supports PLY and SPLAT model formats with advanced checkpoint navigation and snapshot functionality.

## ✨ Features

### **Core 3D Model Display**
- **PLY Format Support**: Full support for Polygon File Format with automatic centering and scaling
- **SPLAT Format Support**: Point cloud visualization for Gaussian Splatting files
- **Real-time Rendering**: Smooth 3D graphics powered by Three.js
- **Interactive Controls**: Drag to rotate, scroll to zoom, right-click to pan

### **Advanced Checkpoint Navigation**
- **6 Predefined Orientations**: Front, Right, Back, Left, Top, Bottom views
- **Custom Snapshots**: Create unlimited custom viewpoints by positioning models
- **Smooth Transitions**: Animated camera movements between checkpoints
- **Smart Navigation**: PREV/NEXT buttons with intelligent boundary handling

### **Snapshot & Customization**
- **📸 Take Snapshot**: Capture any model orientation as a new checkpoint
- **Custom Naming**: Give meaningful names to your saved viewpoints
- **Manage Checkpoints**: Delete custom checkpoints with one click
- **Visual Indicators**: Custom checkpoints highlighted with distinct styling

### **User Experience**
- **Format Toggle**: Switch between PLY and SPLAT formats seamlessly
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient design with smooth animations
- **Loading States**: Visual feedback during model loading and transitions

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation & Running

1. **Navigate to the project directory:**
   ```bash
   cd model-viewer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   ```
   http://localhost:5173
   ```

## 📁 Adding Your Own Models

### PLY Files
1. **Place your `.ply` files** in the `public/` directory
2. **Update the URL** in `src/components/ModelViewer.jsx` (currently set to `/Patchwork chair.ply`)
3. **Models are automatically** centered, scaled, and optimized for viewing

### SPLAT Files
1. **Place your `.splat` files** in the `public/` directory
2. **Update the URL** in `src/components/ModelViewer.jsx` (currently set to `/dino_30k_cropped.splat`)
3. **Point clouds are rendered** as individual colored spheres with proper lighting

## 🎯 Using the Snapshot Feature

### Creating Custom Viewpoints
1. **Position your model** using mouse/touch controls
2. **Click "📸 Take Snapshot"** button
3. **Enter a name** for your viewpoint
4. **Click "Save"** to create the checkpoint

### Managing Custom Checkpoints
- **Custom checkpoints** appear with red borders
- **Delete button (×)** on each custom checkpoint
- **Navigate seamlessly** between default and custom views
- **Unlimited storage** of custom viewpoints

## ⚙️ Customizing Checkpoints

### Default Checkpoints
Edit `src/models/checkpoints.js` to modify predefined orientations:

```javascript
export const checkpoints = [
  {
    id: 1,
    name: "Custom View",
    rotation: { x: 0, y: Math.PI / 4, z: 0 },
    position: { x: 0, y: 0, z: 0 }
  },
  // Add more checkpoints...
];
```

### Custom Checkpoint Properties
Each checkpoint includes:
- **Rotation**: X, Y, Z axis rotations in radians
- **Position**: X, Y, Z coordinates in 3D space
- **Name**: Human-readable description
- **ID**: Unique identifier

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production version
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 📁 Project Structure

```
model-viewer/
├── src/
│   ├── components/
│   │   └── ModelViewer.jsx      # Main 3D viewer with snapshot functionality
│   ├── models/
│   │   └── checkpoints.js       # Default checkpoint definitions
│   ├── styles/
│   │   └── ModelViewer.scss     # Comprehensive SCSS styles with modal support
│   ├── App.jsx                  # Main app component
│   └── main.jsx                 # App entry point
├── public/                       # Place your 3D model files here
│   ├── Patchwork chair.ply      # Sample PLY model
│   ├── dino_30k_cropped.splat  # Sample SPLAT model
│   └── README.md                # Public directory guide
└── package.json                 # Dependencies and scripts
```

## 🎨 Technologies Used

- **React 18** - Modern UI framework with hooks
- **Vite** - Lightning-fast build tool and dev server
- **Three.js** - Powerful 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers and controls
- **SCSS** - Advanced CSS preprocessing with nesting and variables

## 🌐 Browser Support

- **Chrome** (recommended) - Best performance and features
- **Firefox** - Full compatibility
- **Safari** - Works well on macOS and iOS
- **Edge** - Modern Chromium-based version

## 🔧 Troubleshooting

### Model Not Loading
- ✅ Ensure your model file is in the `public/` directory
- ✅ Check the browser console for error messages
- ✅ Verify the file path in `ModelViewer.jsx`
- ✅ Confirm file format is supported (PLY or SPLAT)

### Performance Issues
- ✅ Large PLY files (>50MB) may cause slow loading
- ✅ Consider optimizing your 3D models
- ✅ Use lower polygon counts for better performance
- ✅ SPLAT files are automatically limited to 2000 points for performance

### Snapshot Issues
- ✅ Ensure the model is fully loaded before taking snapshots
- ✅ Check that the snapshot button is enabled (not grayed out)
- ✅ Custom checkpoints are automatically saved in memory

### Build Issues
- ✅ Clear dependencies: `rm -rf node_modules && npm install`
- ✅ Check Node.js version compatibility
- ✅ Ensure all dependencies are properly installed
- ✅ Verify Vite configuration

## 🚀 Advanced Features

### Camera Controls
- **Orbit Controls**: Full 3D navigation
- **Zoom Limits**: Configurable min/max distances
- **Smooth Damping**: Natural camera movement
- **Pan Support**: Move around the scene

### Lighting System
- **Ambient Light**: Overall scene illumination
- **Directional Light**: Main light source
- **Point Light**: Additional highlights
- **Hemisphere Light**: Sky/ground lighting

### Material Properties
- **PBR Materials**: Physically-based rendering
- **Transparency**: Alpha channel support
- **Emissive**: Self-illuminating surfaces
- **Roughness/Metalness**: Realistic material appearance

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and test thoroughly
4. **Commit your changes**: `git commit -m 'Add amazing feature'`
5. **Push to the branch**: `git push origin feature/amazing-feature`
6. **Submit a pull request**

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support & Issues

For help and questions:
1. **Check the troubleshooting section** above
2. **Search existing GitHub issues** for similar problems
3. **Create a new issue** with:
   - Detailed description of the problem
   - Steps to reproduce
   - Browser and OS information
   - Console error messages (if any)

## 🎉 What's New

### Latest Updates
- ✅ **Snapshot Feature**: Create custom viewpoints
- ✅ **Custom Checkpoints**: Unlimited saved orientations
- ✅ **Real Model Support**: PLY and SPLAT file loading
- ✅ **Enhanced UI**: Modern design with smooth animations
- ✅ **Mobile Responsive**: Works on all devices
- ✅ **Performance Optimized**: Smooth 3D rendering

---

**Ready to explore your 3D models?** Start the app with `npm run dev` and begin creating custom viewpoints! 🚀
