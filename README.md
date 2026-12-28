# SkillSwap — Student Skill Exchange Platform

<div align="center">

  <h3>Learn Together. Teach Together. Grow Together.</h3>

  <p>
    <img src="https://img.shields.io/badge/React.js-070D19?style=for-the-badge&logo=react&logoColor=22D3EE" alt="React.js" />
    <img src="https://img.shields.io/badge/Vite-070D19?style=for-the-badge&logo=vite&logoColor=A78BFA" alt="Vite" />
    <img src="https://img.shields.io/badge/JavaScript-070D19?style=for-the-badge&logo=javascript&logoColor=FACC15" alt="JavaScript" />
    <img src="https://img.shields.io/badge/CSS3-070D19?style=for-the-badge&logo=css3&logoColor=38BDF8" alt="CSS3" />
    <img src="https://img.shields.io/badge/Lucide_React-070D19?style=for-the-badge&logo=react&logoColor=60A5FA" alt="Lucide React" />
    <img src="https://img.shields.io/badge/LocalStorage-070D19?style=for-the-badge&logo=googlechrome&logoColor=34D399" alt="LocalStorage" />
  </p>

  <p>
    A modern, responsive, frontend-focused platform that empowers students to exchange knowledge, discover new skills, and connect through peer-to-peer learning.
  </p>

  <p>
    <a href="https://skillswap.pntr.dev/"><strong>Live Website</strong></a> •
    <a href="#features"><strong>Features</strong></a> •
    <a href="#dynamic-workflow--architecture"><strong>Workflow</strong></a> •
    <a href="#getting-started"><strong>Installation</strong></a> •
    <a href="#deployment"><strong>Deployment</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Deployment-HostPeppy-success?style=flat-square" alt="HostPeppy Deployment" />
    <img src="https://img.shields.io/badge/Status-Live-brightgreen?style=flat-square" alt="Live Status" />
    <img src="https://img.shields.io/badge/Architecture-Single_Page_Application-blue?style=flat-square" alt="SPA" />
  </p>

</div>

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Project Objectives](#project-objectives)
4. [Live Deployment](#live-deployment)
5. [Tech Stack](#tech-stack)
6. [Features](#features)
7. [Dynamic Workflow & Architecture](#dynamic-workflow--architecture)
8. [Component Architecture](#component-architecture)
9. [Application Data Flow](#application-data-flow)
10. [Project Structure](#project-structure)
11. [Getting Started](#getting-started)
12. [Available Scripts](#available-scripts)
13. [Implementation Details](#implementation-details)
14. [Data Persistence](#data-persistence)
15. [Responsive Design](#responsive-design)
16. [Testing & Quality Assurance](#testing--quality-assurance)
17. [Deployment](#deployment)
18. [Challenges & Solutions](#challenges--solutions)
19. [Limitations](#limitations)
20. [Future Enhancements](#future-enhancements)
21. [Author](#author)

---

## Project Overview

**SkillSwap** is a student-focused peer-to-peer skill exchange platform designed to make learning collaborative, accessible, and community-driven.

The platform follows a simple idea:

> Everyone has something to teach, and everyone has something new to learn.

Students can explore available skills, discover learning opportunities, showcase what they can teach, and submit requests to exchange knowledge with other students.

Instead of depending entirely on traditional learning platforms or paid courses, SkillSwap encourages students to learn directly from one another through shared knowledge and practical experience.

The application is developed as a responsive React single-page application using Vite, JavaScript, CSS3, and browser LocalStorage.

It provides an interactive frontend experience without requiring an external backend or database for the current prototype.

## Problem Statement

Students often have valuable knowledge and practical skills but lack an accessible platform to exchange them with others.

Some students want to learn programming, design, communication, or other technical and creative skills, while others already possess those skills and are willing to teach.

However, finding suitable learning partners and organizing skill exchanges can be difficult.

SkillSwap addresses this problem by providing a simple platform where students can:

- Discover skills they are interested in learning.
- Explore different categories of skills.
- Identify opportunities to share their existing knowledge.
- Submit skill exchange requests.
- Participate in a collaborative learning environment.

## Project Objectives

- Build a student-focused skill exchange platform.
- Encourage collaborative and peer-to-peer learning.
- Provide an organized collection of discoverable skills.
- Implement interactive search and category filtering.
- Allow students to submit their teaching and learning preferences.
- Deliver a responsive and accessible user interface.
- Demonstrate modern frontend development practices.
- Deploy the application to a publicly accessible hosting environment.

## Live Deployment

<details>
<summary><strong>Production Website Details</strong></summary>

| Property | Details |
|---|---|
| Project | SkillSwap |
| Hosting Provider | HostPeppy |
| Hosting Plan | Starter-MH |
| Live Website | https://skillswap.pntr.dev/ |
| Source Code | https://github.com/Renu436/SkillSwap |
| Frontend Framework | React |
| Build Tool | Vite |
| Deployment Type | Static frontend deployment |

</details>

<div align="center">

### Explore SkillSwap

<a href="https://skillswap.pntr.dev/">
  <img src="https://img.shields.io/badge/VISIT_LIVE_WEBSITE-0891B2?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Visit SkillSwap" />
</a>

</div>

An additional preview deployment is available:

https://skill-swap-beta-nine.vercel.app/

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend Framework | React.js | Component-based UI development |
| Build Tool | Vite | Development server and optimized production builds |
| Programming Language | JavaScript | Application logic and interactivity |
| Markup | HTML5 | Semantic page structure |
| Styling | CSS3 | Responsive layouts and visual design |
| Icons | Lucide React | Consistent interface icons |
| State Management | React Hooks | Component state and lifecycle management |
| Browser Storage | LocalStorage | Client-side submission persistence |
| Version Control | Git | Source code version tracking |
| Repository Hosting | GitHub | Source code management |
| Development Assistant | Kiro | AI-assisted implementation and debugging |
| AI Assistant | ChatGPT | Planning, troubleshooting, and documentation |
| Web Hosting | HostPeppy | Public production deployment |

---

## Features

### 1. Homepage & Hero Section

- Introduces the purpose of SkillSwap.
- Communicates the platform's peer-learning concept.
- Provides clear call-to-action buttons.
- Directs users to explore skills, offer skills, and understand the platform.

### 2. Explore Skills Grid

Displays a collection of skill cards covering technical, creative, and communication-related learning areas.

Example categories include:

| Category | Example Skills |
|---|---|
| Development | Web Development, Programming |
| Design | Graphic Design, UI/UX Design |
| Communication | Public Speaking |
| Creative | Video Editing |

Each skill card provides relevant information, including its name, description, category, difficulty level, and availability details.

### 3. Real-Time Search

Users can search for skills using keywords.

The search functionality supports matching against skill names and descriptions.

**Behavior:**
- Updates displayed results based on the search query.
- Works together with category filters.
- Displays a no-results message when no matching skills are found.
- Allows users to clear the search and restore the full list.

### 4. Category Filtering

Users can filter the skills collection by category.

The filtering logic works alongside the search functionality to help users discover relevant learning opportunities.

### 5. Skill Details Modal

Clicking a skill card opens a detailed modal.

The modal provides additional information about the selected skill and allows users to:

- View skill information.
- Close the modal.
- Navigate directly to the skill exchange form.

### 6. Skill Exchange Submission Form

The submission form allows students to express their learning and teaching interests.

**Form fields:**

- Full Name
- Email Address
- Skill I Can Teach
- Skill I Want to Learn

**Form functionality:**

- Input validation.
- Required-field verification.
- Email format validation.
- Inline error messages.
- Submission confirmation.
- Form reset functionality.

### 7. Submission Confirmation

After successful validation, the application displays a confirmation message.

The submitted information is saved in browser LocalStorage for persistence within the current browser.

### 8. How SkillSwap Works

A dedicated section explains the basic skill exchange process and guides users through discovering skills, sharing knowledge, and submitting requests.

### 9. Community Section

Provides a dedicated section highlighting the collaborative learning concept and encouraging student participation.

### 10. Navigation & Footer

- Structured navigation between website sections.
- Clear section links.
- Consistent visual styling.
- Footer information and navigation links.

---

## Dynamic Workflow & Architecture

The application follows a user-driven workflow, beginning with the homepage and continuing through skill discovery, search, filtering, skill details, and form submission.

### Workflow Diagram

![SkillSwap Dynamic Flowchart](assets/skillswap-flowchart.svg)

### Interactive Main User Journey

```mermaid
flowchart TD
    classDef userAction fill:#1E3A8A,stroke:#3B82F6,stroke-width:2px,color:#F8FAFC
    classDef uiComponent fill:#0F172A,stroke:#06B6D4,stroke-width:2px,color:#F8FAFC
    classDef decision fill:#312E81,stroke:#8B5CF6,stroke-width:2px,color:#F8FAFC
    classDef logic fill:#2E1065,stroke:#A78BFA,stroke-width:2px,color:#F8FAFC
    classDef storage fill:#064E3B,stroke:#10B981,stroke-width:2px,color:#F8FAFC
    classDef error fill:#4C0519,stroke:#F43F5E,stroke-width:2px,color:#F8FAFC

    Start(["User Visits SkillSwap"]):::userAction
    Load["Load Homepage and Navigation"]:::uiComponent
    Start --> Load

    Load --> Home{"Select Homepage Action"}:::decision

    Home -->|Explore Skills| Explore["Explore Skills Section"]:::uiComponent
    Home -->|Offer a Skill| Form["Skill Exchange Form"]:::uiComponent
    Home -->|Learn More| How["How SkillSwap Works"]:::uiComponent

    Explore --> Search["Search Keyword or Select Category"]:::userAction
    Search --> Filter["Filter skills.js Data"]:::logic
    Filter --> Results{"Matching Skills Found?"}:::decision

    Results -->|No| Empty["Display No-Results Message"]:::error
    Empty --> Clear["Clear Search and Filters"]:::userAction
    Clear --> Explore

    Results -->|Yes| Cards["Display Matching Skill Cards"]:::uiComponent
    Cards --> Select["Select a Skill Card"]:::userAction
    Select --> Modal["Open Skill Details Modal"]:::uiComponent

    Modal --> ModalChoice{"Select Modal Action"}:::decision
    ModalChoice -->|Close| Cards
    ModalChoice -->|Exchange| Form

    Form --> Input["Enter Name, Email, Teach and Learn Skills"]:::userAction
    Input --> Submit["Submit Form"]:::userAction
    Submit --> Validate{"Validation Successful?"}:::decision

    Validate -->|No| Error["Display Inline Validation Errors"]:::error
    Error --> Input

    Validate -->|Yes| Confirm["Display Success Confirmation"]:::uiComponent
    Confirm --> Save["Save Submission to LocalStorage"]:::storage
    Save --> Reset["Reset Form"]:::userAction

    How --> Community["Community Section"]:::uiComponent
    Community --> Footer["Footer and Navigation"]:::uiComponent
```

### Architecture Overview

SkillSwap follows a frontend-oriented component architecture.

The application separates the interface into reusable components and maintains skill information independently from the presentation layer.

The main architectural responsibilities are:

| Component / Layer | Responsibility |
|---|---|
| Application Entry | Initializes the React application |
| Main Application | Coordinates application sections and state |
| Navbar | Provides navigation |
| Hero | Introduces the platform |
| Skills Data | Stores predefined skill information |
| Skills Section | Displays skill cards |
| Search & Filter | Handles skill discovery |
| Skill Card | Displays individual skill information |
| Skill Modal | Displays selected skill details |
| Exchange Form | Collects user submissions |
| LocalStorage | Persists submissions in the browser |
| Footer | Provides supporting navigation and information |

---

## Component Architecture

The application uses reusable React components to keep the interface organized and maintainable.

### Main Component Responsibilities

**App Component**

- Acts as the main application container.
- Coordinates page sections.
- Manages shared application state where required.

**Navbar Component**

- Displays navigation links.
- Helps users navigate between sections.
- Provides access to important website actions.

**Hero Component**

- Introduces the platform.
- Provides primary call-to-action buttons.

**Skills Component**

- Renders the available skill collection.
- Coordinates search and category filtering.

**SkillCard Component**

- Displays individual skill information.
- Provides interaction to open the details modal.

**SkillModal Component**

- Displays selected skill information.
- Provides actions to close the modal or continue to the exchange form.

**ExchangeForm Component**

- Collects user information.
- Performs form validation.
- Handles submission and confirmation.

**Footer Component**

- Displays supporting links and information.

---

## Application Data Flow

SkillSwap uses React state and browser LocalStorage to manage its frontend data.

### Skill Discovery Flow

1. Predefined skill data is loaded from `skills.js`.
2. The user enters a search keyword or selects a category.
3. React state tracks the selected filters.
4. The application filters the skill collection.
5. Matching skill cards are rendered dynamically.
6. An empty-state message is displayed if no results are found.

### Form Submission Flow

1. The user enters their details.
2. React captures the input values.
3. Validation checks the submitted information.
4. Invalid fields display appropriate error messages.
5. Valid information is stored in LocalStorage.
6. A confirmation message is displayed.
7. The user can reset the form for another submission.

### State Management

React Hooks are used to manage the interactive behavior.

| Hook | Purpose |
|---|---|
| `useState` | Manages search queries, filters, modal state, and form values |
| `useEffect` | Handles side effects and synchronization with browser storage where implemented |

---

## Project Structure

The following is a representative structure for the application. Check the actual repository before changing file names or paths.

```text
SkillSwap/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── SkillCard.jsx
│   │   ├── SkillModal.jsx
│   │   ├── ExchangeForm.jsx
│   │   └── Footer.jsx
│   │
│   ├── data/
│   │   └── skills.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── assets/
│   └── skillswap-flowchart.svg
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

**Note:** The structure above describes the intended organization. The actual filenames and directories may differ depending on the current implementation.

---

## Getting Started

Follow these instructions to run SkillSwap locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js (LTS version recommended)
- npm
- Git
- A code editor such as Visual Studio Code

Verify your installations:

```bash
node -v
npm -v
git --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/Renu436/SkillSwap.git
```

### 2. Navigate to the Project

```bash
cd SkillSwap
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Vite will provide a local development URL, usually:

```text
http://localhost:5173/
```

Open the displayed URL in your browser.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the local development server |
| `npm run build` | Generates the optimized production build |
| `npm run preview` | Previews the production build locally |

---

## Implementation Details

### Search and Filtering Logic

The skill discovery feature uses JavaScript array filtering to identify matching skills.

Conceptually, the process is:

```javascript
const filteredSkills = skills.filter((skill) => {
  const matchesSearch =
    skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    skill.description.toLowerCase().includes(searchQuery.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    skill.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
```

The filtered collection is then rendered as skill cards.

*This is an illustrative example of the filtering approach; the actual implementation may use different property names or logic.*

### Form Validation

The form validates user inputs before accepting a submission.

Validation includes:

- Checking required fields.
- Verifying the email format.
- Displaying field-specific error messages.
- Preventing submission when required information is invalid.

### Modal Interaction

The skill details modal uses React state to control its visibility and selected skill information.

Users can close the modal or navigate to the exchange form.

---

## Data Persistence

The current version uses browser LocalStorage instead of an external database.

### How It Works

- Form submissions are converted into JSON-compatible data.
- The data is saved in the browser's LocalStorage.
- Stored submissions remain available in the same browser profile across page reloads.
- The application can retrieve the stored information when its persistence logic runs.

### Example LocalStorage Operations

```javascript
// Save data
localStorage.setItem(
  "skillswap_submissions",
  JSON.stringify(submissions)
);

// Retrieve data
const savedSubmissions = JSON.parse(
  localStorage.getItem("skillswap_submissions") || "[]"
);
```

These snippets illustrate the storage mechanism and are not necessarily the exact implementation.

**Important:** LocalStorage is browser-specific. It does not synchronize submissions between different users or devices and is not a substitute for server-side storage.

---

## Responsive Design

SkillSwap is designed to provide a consistent experience across different screen sizes.

### Desktop

- Structured navigation.
- Multi-column skill card layouts.
- Comfortable content spacing.
- Clear section hierarchy.

### Tablet

- Adaptable grid layouts.
- Flexible content widths.
- Responsive navigation and form elements.

### Mobile

- Single-column content layouts where appropriate.
- Mobile-friendly navigation.
- Readable text and spacing.
- Accessible form controls.
- Responsive skill cards and modals.

The responsive interface is implemented using CSS layouts and media queries.

---

## Testing & Quality Assurance

The application was checked against its main functional and usability requirements.

| Test Area | Verification |
|---|---|
| Homepage | Homepage content and navigation |
| Skills Section | Skill cards and descriptions |
| Search | Keyword-based skill search |
| Filtering | Category-based filtering |
| Empty State | No-results feedback |
| Skill Modal | Open and close interactions |
| Form Validation | Required fields and email validation |
| Form Submission | Confirmation feedback |
| LocalStorage | Browser-side persistence |
| Responsive Design | Mobile and desktop layouts |
| Production Build | Vite production build |
| Deployment | Public HostPeppy website |

### Production Build Verification

Run:

```bash
npm run build
```

The optimized production output is generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment

SkillSwap is deployed on HostPeppy using its shared hosting environment.

### Hosting Information

| Detail | Value |
|---|---|
| Hosting Provider | HostPeppy |
| Hosting Plan | Starter-MH |
| Domain | skillswap.pntr.dev |
| Live URL | https://skillswap.pntr.dev/ |
| Deployment Type | Static React application |

### Deployment Process

**Step 1: Generate Production Build**

```bash
npm run build
```

**Step 2: Locate the Build Files**

Vite generates the production files inside:

```text
dist/
```

**Step 3: Access HostPeppy cPanel**

Log in to the HostPeppy hosting account and open File Manager.

**Step 4: Upload Production Files**

Upload the contents of the `dist/` directory into the configured website document root, typically:

```text
public_html/
```

The contents should include `index.html` and the generated assets directory.

**Step 5: Verify Deployment**

Open the public website:

https://skillswap.pntr.dev/

Check that the page loads and the JavaScript and CSS assets are accessible.

**Step 6: Verify HTTPS**

Confirm that the website is accessible using HTTPS and that the browser does not report certificate errors.

### Deployment Architecture

```mermaid
flowchart TD
    A["React Source Code"] --> B["Vite Build Process"]
    B --> C["Production dist Directory"]
    C --> D["Upload Through cPanel File Manager"]
    D --> E["HostPeppy public_html"]
    E --> F["skillswap.pntr.dev"]
    F --> G["Browser Loads SkillSwap"]
```

---

## Challenges & Solutions

### 1. React Application Deployment

**Challenge:** Deploying a Vite-based React application to shared hosting required preparing the correct production files.

**Solution:** Generated the production build using Vite and uploaded the contents of the build directory to HostPeppy.

### 2. Domain Configuration

**Challenge:** The initial primary domain entered during hosting setup was not registered or owned by me.

**Solution:** Created a free subdomain through PNTR and configured its DNS records to point to the hosting server, with assistance from the hosting provider.

### 3. Browser Data Persistence

**Challenge:** The application needed to preserve form submissions without an external backend.

**Solution:** Implemented browser LocalStorage for client-side persistence.

### 4. Responsive Layouts

**Challenge:** Maintaining a consistent interface across desktop and mobile devices required adaptable layouts.

**Solution:** Used responsive CSS layouts and media queries.

### 5. Form Validation

**Challenge:** Users could submit incomplete or invalid information.

**Solution:** Added client-side validation and inline feedback to guide users through the submission process.

---

## Limitations

The current version is a frontend-focused prototype.

- No backend API is integrated.
- No database is connected.
- Submissions are stored only in the current browser's LocalStorage.
- There is no centralized student account system.
- Users cannot yet communicate with other students through real-time messaging.
- LocalStorage should not be used for sensitive personal information.

These limitations provide opportunities for future development.

---

## Future Enhancements

The platform can be extended into a complete skill exchange ecosystem.

### Authentication & User Management

- Student registration and login.
- Secure authentication.
- Individual student profiles.
- Profile editing and skill management.

### Backend & Database

- Backend API integration.
- PostgreSQL or MongoDB database.
- Persistent user and skill records.
- Centralized skill exchange requests.

### Communication

- Real-time messaging.
- Exchange request notifications.
- Student-to-student communication.
- Request status tracking.

### Advanced Features

- Ratings and reviews.
- Skill recommendations.
- Advanced search and filtering.
- Personalized dashboards.
- Admin management panel.
- Skill exchange analytics.



---

## Author

<div align="center">

### Renuka Maddineni

**Frontend Developer | AI/ML Enthusiast**

Building interactive applications and exploring intelligent software solutions.

<p>
  <a href="https://github.com/Renu436">
    <img src="https://img.shields.io/badge/GitHub-Renu436-181717?style=for-the-badge&logo=github" alt="GitHub" />
  </a>
  <a href="https://skillswap.pntr.dev/">
    <img src="https://img.shields.io/badge/Live_Project-SkillSwap-0891B2?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Project" />
  </a>
</p>

**Project:** SkillSwap  
**Repository:** https://github.com/Renu436/SkillSwap  
**Live Website:** https://skillswap.pntr.dev/

</div>

---

<div align="center">

### SkillSwap

**Share Knowledge. Exchange Skills. Build Together.**

Made with dedication by Renuka Maddineni.

</div>
