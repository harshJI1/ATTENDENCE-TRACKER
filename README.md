# 🎓 JECRC AI & DS Semester 1 Smart Attendance Tracker

A complete, mobile-first, high-precision personal semester attendance management system designed for **Artificial Intelligence & Data Science (AI & DS) Semester 1 at JECRC Foundation** (24 August 2026 – 8 January 2027).

---

## 🚀 Key Features

### 1. Semester & Timetable Engine
- **Academic Term**: 24 August 2026 to 8 January 2027.
- **Minimum Required Attendance**: 75% threshold with configurable safe (≥ 80%), warning (75–79.99%), and critical (< 75%) alerts.
- **Class-wise Tracking**:
  - 1-hour lecture = 1 attendance event
  - 2-hour practical lab = 1 attendance event
- **Initial Seed State**:
  - Pre-seeded with **1 Maths class missed on 24 August 2026** (Conducted: 1, Present: 0, Absent: 1 → 0% Critical).
  - All other subjects start fresh and automatically generate as the semester progresses.
- **Batch Resolution**:
  - Built-in support for **Batch 1** and **Batch 2** overlapping labs (CE Lab, CH Lab, CP Lab, CAEG) ensuring no double-counting.

### 2. Accurate Mathematical Engine
- **Strict Overall Attendance**:
  $$\text{Overall Attendance } (\%) = \frac{\sum \text{Present}}{\sum \text{Conducted}} \times 100$$
  *(Never averages subject percentages. Cancelled classes and holidays strictly excluded from conducted count.)*
- **Safe Leaves Calculation (Bunk Buffer)**:
  For $R = 0.75$:
  $$L = \left\lfloor \frac{4P - 3T}{3} \right\rfloor$$
  Finds the exact integer number of future classes that can be missed while staying $\ge 75\%$.
- **Recovery Classes Required**:
  $$R_{\text{rec}} = \max(0, \lceil 3T - 4P \rceil)$$
  Finds consecutive classes required to attend to return back to $75\%$.
- **Zero Rounding Distortion**: Avoids upwards rounding that could falsely signal a safe leave to a student.

### 3. Interactive Leave Simulation & Bunk Planner
- **"Leaves I Can Take" Hero View**: Immediate subject-by-subject table showing attendance %, conducted, present, absent, safe misses, and status.
- **"Can I Take Leave Today / Tomorrow?"**:
  - Instant scenario calculation: Current %, If Present %, If Absent %, 🟢 **ABSENCE SAFE** vs 🔴 **ABSENCE NOT SAFE**.
  - Multi-miss slider ("What if I miss 3 classes of Maths?").

### 4. Smart Timetable Upload & Versioning (Section 25)
- **Multi-Format Upload**: Accepts Images (PNG, JPG screenshots), PDFs, and CSV/Excel files.
- **Intelligent Extraction & OCR**: Recognizes days, periods, lab durations, rooms, and faculty.
- **Fuzzy Subject Matcher**: Intelligently resolves abbreviations (e.g. `M` → `Maths`, `PPS` → `Programming for Problem Solving`, `CH` → `Engineering Chemistry`, `CP LAB` → `Computer Programming Lab`).
- **Diff & Conflict Review**: Shows Old vs New side-by-side comparison (+ New, - Removed, ↔ Changed, ✓ Unchanged).
- **Effective Date Mechanism**: Choose when the new timetable takes effect (Today, Tomorrow, or Custom date).
- **Historical Attendance Protection**: **Timetable updates apply ONLY from the effective date onwards and NEVER alter historical attendance records.**

### 5. Calendar, Extra Classes & Holidays
- **Full Semester Calendar**: Interactive calendar from Aug 2026 to Jan 2027 with color-coded daily status dots.
- **Academic Day Modifiers**:
  - `+ Add Extra Class`: For weekend or holiday makeup sessions.
  - `Cancel Class`: Removes class from conducted count without penalizing attendance.
  - `Move Class`: Reschedules a slot with audit logging.
  - `Holiday Manager`: Designate holidays to automatically mark day classes as *Holiday / Not Conducted*.

### 6. Fast Attendance Marking (< 10 seconds)
- `⚡ Mark All Present` 1-tap bulk daily marking.
- 1-tap `Present` / `Absent` quick toggle buttons.
- Absence reason categorizer (Medical, Urgent Work, Normal, Officially Excused).

### 7. Data Backup & Local Storage
- LocalStorage persistence with full offline PWA capability.
- Export / Import JSON full backup.
- Export CSV attendance logs.
- Reset to default semester state.

---

## 📱 Running the Application Locally

```bash
# Navigate to project directory
cd C:\Users\HP\.gemini\antigravity\scratch\jecrc-attendance-tracker

# Start Python lightweight web server
python -m http.server 8080
```

Open **`http://localhost:8080`** in your mobile browser or desktop browser (with mobile view enabled in DevTools).

---

## 📁 Project Architecture

```
jecrc-attendance-tracker/
├── index.html                  # Mobile-first shell and top/bottom navigation
├── manifest.json               # Web PWA manifest
├── sw.js                       # Service worker for offline use
├── css/
│   └── main.css                # Dark mode, glassmorphism, badge styles
├── js/
│   ├── config.js               # JECRC AI & DS Sem 1 default config, subjects & batches
│   ├── engine.js               # Mathematical formulas, safe leaves, recovery & forecasting
│   ├── db.js                   # LocalStorage manager, backup export/import & seed data
│   ├── timetableEngine.js      # Schedule generator, versioning, effective dates & conflicts
│   ├── ocrParser.js            # Smart timetable upload OCR & fuzzy matcher
│   ├── app.js                  # Main controller, router & event coordinator
│   └── components/
│       ├── dashboard.js        # Home screen, overall circular gauge & alert banners
│       ├── todayView.js        # Daily attendance marker (<10s fast flow)
│       ├── calendarView.js     # Full semester calendar (Aug 2026 – Jan 2027)
│       ├── leavePlanner.js     # "Leaves I Can Take" & "Can I Take Leave?" simulator
│       ├── subjectView.js      # Subject-wise dashboards & drill-downs
│       ├── statsForecast.js    # Weekly/monthly stats & long-range forecasts
│       ├── historyView.js      # Complete attendance log with inline editing
│       ├── timetableUpload.js  # Smart Timetable Upload modal & diff review
│       ├── classModifiers.js   # Add Extra Class, Cancel Class & Move Class modals
│       ├── holidaysManager.js  # Holiday manager modal
│       ├── onboarding.js       # 5-step initial setup wizard
│       └── settingsModal.js    # Batch selector, thresholds, backup & restore
└── README.md
```
