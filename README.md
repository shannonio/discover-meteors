# ☄️ Meteorite Adventure Explorer

Meteorite Adventure Explorer is an interactive educational map that transforms NASA’s meteorite landing dataset into an exploratory learning experience.

Users can explore meteorites discovered around the world, learn about their composition and history, and complete discovery missions designed to encourage curiosity about space science and geography.

The application focuses on **interactive data exploration**, **visual learning**, and **playful discovery mechanics**.

---

# Product Goals

The goal of this project was to take a **large scientific dataset** and design an interface that makes it:

- approachable
- interactive
- educational
- fun to explore

Rather than building a traditional data dashboard, the application reframes the dataset as a **space exploration experience**.

Users are encouraged to explore meteorites across geography and time while learning about their scientific significance.

---

# Target User

### Primary audience

Middle school students (ages ~10–14)

Design decisions were intentionally optimized for this audience:

- visual discovery feedback
- simplified language
- playful UI elements
- exploration missions
- interactive map navigation

The application is intended to feel like a **science learning tool combined with a discovery game**.

---

# Dataset

This application uses NASA’s **Meteorite Landings dataset**.

Dataset source:

https://data.nasa.gov/dataset/meteorite-landings

Important fields used:

| Field    | Purpose                                |
| -------- | -------------------------------------- |
| name     | meteorite name                         |
| recclass | meteorite composition class            |
| mass     | meteorite mass                         |
| year     | discovery year                         |
| reclat   | latitude                               |
| reclong  | longitude                              |
| fall     | whether the meteorite was seen falling |

Due to CORS restrictions on the public dataset endpoint, the dataset is **stored locally as JSON** in the repository.

---

# Application Overview

The interface is organized into **three primary areas**.

| Controls | Map | Learning Panels |

### Controls (Left Panel)

Provides tools for exploring the dataset.

Features:

- timeline filter
- dataset insights
- largest meteorite list

This panel allows users to control **how the dataset is explored**.

---

### Interactive Map (Center Panel)

The map is the primary exploration surface.

Features include:

- global meteorite visualization
- marker size representing meteorite mass
- color coding based on meteorite type
- hover tooltips
- meteorite selection
- animated map navigation
- emoji marker for selected meteorite

This area provides the **primary discovery experience**.

---

### Learning Panels (Right Panel)

Two tabbed panels provide educational context and exploration goals.

#### Discovery Tabs

Provide information about the selected meteorite.

Tabs include:

- Fun Facts
- History
- Geography

These panels help users understand the **scientific and geographic significance** of each meteorite.

---

#### Explorer Tabs

Gamifies the learning experience.

Tabs include:

- Missions
- Challenge

Example missions:

- Find a meteorite discovered before 1900
- Find a meteorite heavier than 10kg
- Find one in Europe
- Find one in the Southern Hemisphere

This layer encourages **active exploration of the dataset**.

---

# Key Features

### Interactive Global Map

Meteorites are visualized across the world using **Leaflet**.

Each meteorite marker communicates multiple dimensions of data:

| Visual Element  | Data Represented            |
| --------------- | --------------------------- |
| Marker position | geographic landing location |
| Marker size     | meteorite mass              |
| Marker color    | meteorite composition       |
| Emoji marker    | selected meteorite          |

---

### Color Coding

Meteorites are colored based on composition.

| Color     | Meaning                     |
| --------- | --------------------------- |
| 🟣 Purple | Iron meteorites             |
| 🟠 Orange | Chondrite meteorites        |
| 🔴 Red    | Meteorites observed falling |
| 🔵 Blue   | Other meteorite types       |

This allows users to quickly recognize patterns across the dataset.

---

### Discovery Mechanics

When a meteorite is selected:

- the map smoothly navigates to its location
- the meteorite is highlighted with an emoji marker
- discovery feedback is shown

This reinforces the feeling of exploration.

---

### Missions and Challenges

Gamification elements encourage users to interact with the map.

Missions track discoveries and encourage users to find meteorites that match specific criteria.

Challenges generate prompts encouraging continued exploration.

---

# Architecture

The application follows a **component-based architecture** using React.

High level structure:

App
├── Controls
│ ├── TimeControls
│ ├── Insights
│ └── LargestMeteorites
│
├── Map
│ └── MapView
│
└── Learning Panels
├── DiscoveryTabs
└── ExplorerTabs
├── ExplorerMissions
└── ChallengeCard

---

# State Management

Global state is managed using **Zustand**.

State includes:

- meteorite dataset
- filtered meteorites
- selected meteorite
- discovered meteorites
- filter settings

Zustand was selected because it:

- minimizes boilerplate
- avoids complex reducer structures
- integrates naturally with React hooks

---

# Data Flow

The application follows a simple data pipeline.

NASA Dataset
↓
Local JSON Import
↓
Data Normalization
↓
Zustand Global Store
↓
UI Components
↓
User Interaction
↓
State Updates
↓
Map + Panels Update

---

# Data Normalization

The dataset is normalized before use.

Normalization steps include:

- converting latitude/longitude to numbers
- converting mass values to numeric format
- extracting year values from timestamps
- calculating hemisphere
- calculating geographic region
- filtering invalid records

This ensures the UI operates on **consistent data structures**.

---

# Technology Stack

### Frontend

- React
- Vite

### Mapping

- Leaflet
- React Leaflet

### State Management

- Zustand

### Styling

- Custom CSS

### Data

- NASA Meteorite Landings Dataset

---

# Performance Considerations

The dataset contains thousands of meteorite records.

Performance optimizations include:

- rendering meteorites as **CircleMarker** instead of DOM elements
- limiting the number of markers rendered
- memoizing computed data where possible
- separating global state from local component state

These decisions help maintain responsive map interactions.

---

# Design Tradeoffs

### Local Dataset vs API

The dataset is stored locally instead of fetched dynamically.

Reason:

- NASA dataset endpoint does not allow cross-origin requests.

Tradeoff:

- dataset must be updated manually if the source changes.

---

### Zustand vs Redux

Zustand was selected for state management.

Benefits:

- simpler API
- minimal boilerplate
- faster development

Tradeoff:

- fewer ecosystem tools compared to Redux.

---

### CircleMarker vs Marker

Most meteorites are rendered using **CircleMarker** instead of Leaflet Markers.

Reason:

- significantly better performance for large datasets

Only the **selected meteorite** uses a custom HTML marker.

---

# Running the Project Locally

## 1. Clone the repository

```bash
git clone <repo-url>
cd meteorite-explorer
npm install
npm run dev
```

open http://localhost:5173
