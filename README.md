# 🚀 CampusEdge AI - Placement Prep Platform

An AI-powered placement preparation web application for engineering students combining **LeetCode-style Data Structures & Algorithms (DSA)** solving environment with **IndiaBIX-style Aptitude & Logical Reasoning** test module.

---

## 📁 Project Structure

```
placement-prep-platform/
├── backend/
│   ├── server.js              # Standard HTTP API Server (Port 5000)
│   ├── db.js                  # SQL & Persistent JSON File Database Manager
│   ├── schema.sql             # SQL Database Table Schema
│   ├── seed.js                # Database Seeder Script
│   ├── update_templates.js    # Multi-language starter code generator
│   └── placement_prep_db.json # Persistent database storage file
├── frontend/
│   ├── index.html             # React 18 Glassmorphic Web App UI (Port 3000)
│   └── static_server.js       # Static Web Server
└── package.json               # Main unified project configuration
```

---

## ⚡ How to Run in IDE

### 1. Start API Server (Backend)
```bash
node backend/server.js
```
Running on **http://localhost:5000**

### 2. Start Web Interface (Frontend)
```bash
node frontend/static_server.js
```
Running on **http://localhost:3000**

---

## 🔥 Key Features

1. **Customizable Daily Streak System**:
   - Streak increments **only** when 100% of both daily DSA and Aptitude targets are completed.
   - Includes real-time progress dashboard and 14-day history visualizer.
   - Endpoint `/api/streak/reset` allows resetting streak counter for testing.

2. **LeetCode-Style DSA Environment**:
   - Standard problem descriptions, constraints, examples, runtime/memory stats.
   - Supports **Python, C++, C, Java, and JavaScript** with starter code templates.
   - Multi-Language Execution & Assertion Engine that evaluates real outputs and rejects dummy return statements.

3. **IndiaBIX-Style Aptitude Environment**:
   - Quantitative Aptitude, Logical Reasoning, and Verbal Ability questions.
   - Step-by-step formula breakdown and detailed solution explanations.

4. **AI Recommendation Engine**:
   - Recommends personalized daily questions based on target roles, companies, and performance areas.
