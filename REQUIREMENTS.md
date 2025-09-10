# 🌱 Garden Simulator Website – Refined Requirements Document

## 1. Purpose
A delightful, interactive garden simulator that mirrors your real garden, helping you design beds, track plant growth in real-time, and receive smart care guidance based on actual weather conditions—all wrapped in a playful, intuitive interface.

---

## 2. Core User Journey
1. **Setup**: Draw garden layout and plant seeds with planting dates
2. **Daily Check-ins**: View garden status, complete watering tasks, see growth progress  
3. **Care Management**: Receive weather-aware watering reminders and harvest notifications
4. **Harvest Celebration**: Get notified when plants are ready and mark them as harvested

---

## 3. Functional Requirements

### 3.1 Garden Design System
- **Simple Bed Creation**
 - Click-and-drag to create rectangular beds on a grid
 - Preset common sizes (4x4, 4x8, 4x12 ft) with custom option
 - Snap-to-grid for clean alignment
 - Bed labels (e.g., "Tomato Bed", "Herb Corner")

- **Visual Helpers**
 - Grid overlay with foot measurements
 - Undo/redo for layout changes
 - Save multiple garden layouts ("Spring Garden", "Fall Garden")

### 3.2 Seed Planting & Plant Database
- **Curated Plant Library**
 - 20-30 common vegetables, herbs, and fruits
 - Each plant includes: growth timeline, care needs, spacing requirements, companion plants
 - Seasonal planting recommendations
 - Visual seed packets for selection

- **Smart Planting**
 - Drag seed onto bed with automatic spacing suggestions
 - Plant-specific care instructions popup
 - Planting date selector (defaults to today)
 - Quantity tracker (e.g., "6 tomato plants")

**Priority Plants for MVP:**
- Vegetables: Tomatoes, Lettuce, Carrots, Peppers, Cucumbers, Radishes
- Herbs: Basil, Cilantro, Parsley, Chives
- Quick-growing: Microgreens, Sprouts

### 3.3 Growth Simulation & Visualization
- **Time-Accurate Growth**
 - Real calendar days = simulation days
 - Daily visual updates at midnight
 - Growth stages: Seed → Sprout → Seedling → Mature → Harvest Ready → Past Prime

- **Visual Progress Indicators**
 - Plants grow taller/wider over time
 - Color changes (green intensity, flowering, fruiting)
 - Harvest-ready plants have subtle glow or sparkle effect
 - Progress bars on plant detail view

### 3.4 Smart Care System
- **Weather-Integrated Watering**
 - Daily watering recommendations per plant type
 - Automatic adjustment for rainfall (reduces watering needs)
 - Visual watering checklist with checkboxes
 - "Skip watering" option with reason (rain, soil still moist)

- **Intelligent Notifications**
 - Morning watering reminders (if needed)
 - Harvest readiness alerts ("Your lettuce is perfect for picking!")
 - Weather warnings ("Frost expected - consider covering tender plants")

### 3.5 Weather Integration
- **Location-Based Weather**
 - ZIP code input for local weather data
 - Current conditions display
 - 7-day forecast for planning
 - Historical rainfall tracking

- **Smart Adjustments**
 - Rain > 0.25" = reduce watering recommendations
 - Temperature extremes trigger care alerts
 - Seasonal transition reminders

---

## 4. User Interface Design

### 4.1 Dashboard (Homepage)
- **Today's Garden Status**
 - Weather widget with current conditions
 - Plants needing water today
 - Plants ready to harvest
 - Quick garden health score

- **Quick Actions**
 - "Water Garden" button → checklist view
 - "Check Growth" → garden canvas view
 - "Add Plants" → seed selection

### 4.2 Garden Canvas
- **Clean, Intuitive Layout**
 - Overhead 2D view with subtle shadows/depth
 - Plants as cute, simple icons/sprites
 - Zoom levels: Overview → Bed Detail → Plant Detail
 - Pan/scroll for larger gardens

- **Interactive Elements**
 - Click plant → growth details popup
 - Hover → quick plant info tooltip
 - Drag to plant new seeds
 - Right-click → plant care menu

### 4.3 Mobile-First Design
- **Touch-Friendly Interface**
 - Large tap targets for plant selection
 - Swipe gestures for navigation
 - Simplified mobile layout
 - Offline capability for viewing (PWA)

---

## 5. Animation & Visual Style

### 5.1 Art Direction
- **Friendly, Approachable Style**
 - Hand-drawn/watercolor aesthetic
 - Soft, natural color palette (earth tones, plant greens)
 - Minimal but expressive plant illustrations
 - Subtle texture overlays (soil, wood planters)

### 5.2 Micro-Animations
- **Growth Transitions**
 - Gentle size increases daily
 - Leaf unfurling animations
 - Flower blooming sequences
 - Fruit development stages

- **Interaction Feedback**
 - Water droplets when marking as watered
 - Sparkle effect on harvest-ready plants
 - Gentle bounce on button presses
 - Success animations for completing tasks

---

## 6. Technical Architecture

### 6.1 Frontend Stack
- **Framework**: React or Vue.js for component-based UI
- **Hosting**: AWS S3 + CloudFront for global delivery
- **State Management**: Local storage for garden data, cloud sync for backups
- **Animation**: CSS transitions + lightweight JavaScript library

### 6.2 Backend Services
- **API**: AWS Lambda + API Gateway (serverless)
- **Database**: DynamoDB for user gardens and plant data
- **Authentication**: Simple admin password for data management
- **Weather**: OpenWeatherMap API (free tier: 1000 calls/day)

### 6.3 Data Structure

Garden: {
id, name, location, beds[]
}
Bed: {
id, dimensions, position, plants[]
}
Plant: {
id, type, plantedDate, position, lastWatered, notes
}
PlantType: {
name, growthStages[], wateringFrequency, harvestWindow
}

---

## 7. MVP Scope (Phase 1)
**Core Features Only:**
- Simple bed drawing (rectangles only)
- 10-15 common plants with growth timelines
- Basic weather integration (rainfall adjustment)
- Daily watering checklist
- Growth visualization (3-4 stages per plant)
- Harvest notifications

**Intentionally Excluded from MVP:**
- User accounts/login
- Advanced bed shapes
- Plant disease simulation
- Social features
- Mobile app (web-only initially)

---

## 8. Future Enhancements (Post-MVP)
- **Gamification**: Streaks, badges, garden score
- **Smart Suggestions**: AI-powered planting recommendations
- **Community Features**: Share garden photos, local growing tips
- **Advanced Weather**: Frost alerts, growing degree days
- **IoT Integration**: Smart sprinkler system connections
- **Plant Disease & Pest Management**: Visual diagnosis tools

---

## 9. Success Metrics
- **User Engagement**: Daily active users, session duration
- **Feature Usage**: Watering completion rate, harvest logging
- **Accuracy**: User feedback on growth timing vs. real plants
- **Retention**: Users returning after 30 days