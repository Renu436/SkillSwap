<div align="center">

# SkillSwap — Student Skill Exchange Platform

<p>
  <img src="https://img.shields.io/badge/React.js-070D19?style=for-the-badge&logo=react&logoColor=22D3EE" alt="React.js" />
  <img src="https://img.shields.io/badge/Vite-070D19?style=for-the-badge&logo=vite&logoColor=A78BFA" alt="Vite" />
  <img src="https://img.shields.io/badge/CSS3-070D19?style=for-the-badge&logo=css3&logoColor=38BDF8" alt="CSS3" />
  <img src="https://img.shields.io/badge/Lucide_React-070D19?style=for-the-badge&logo=react&logoColor=60A5FA" alt="Lucide React" />
  <img src="https://img.shields.io/badge/LocalStorage-070D19?style=for-the-badge&logo=googlechrome&logoColor=34D399" alt="Browser LocalStorage" />
</p>

<p>
  A modern, frontend-focused web platform where students can discover skills they want to learn and connect with opportunities to exchange their existing skills with peers.
</p>

<p>
  <a href="#features"><b>Features</b></a> •
  <a href="#dynamic-workflow--architecture"><b>Workflow Diagram</b></a> •
  <a href="#component-architecture"><b>Architecture</b></a> •
  <a href="#getting-started"><b>Getting Started</b></a>
</p>

</div>

---

## Overview

**SkillSwap** is built as a responsive single-page React application bundled with Vite. It uses static skill data (`skills.js`), client-side search and category filtering, modal-based skill previews, validated skill-exchange requests, and **browser LocalStorage** persistence—requiring no external backend or database.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React.js |
| Build Tool | Vite |
| Styling | CSS3 (responsive layouts & modern SaaS theme) |
| Icons | Lucide React |
| State Management | React Hooks (`useState`, `useEffect`) |
| Storage | Browser LocalStorage (JSON persistence) |
| Deployment | HostPeppy *(planned)* |

---

## Features

- **Homepage & Hero Section:** Clear introduction to SkillSwap with call-to-action buttons to **Explore Skills**, **Offer a Skill**, or **Learn How It Works**.
- **Explore Skills Grid:** Displays skill cards containing the skill name, short description, category, difficulty level, and student availability.
- **Real-Time Search & Category Filter:** Searches skill names and descriptions, filters by category, shows a no-results message when nothing matches, and lets users clear filters with one click.
- **Skill Details Modal:** Clicking any skill card opens a detailed modal with options to close or jump straight to the exchange form.
- **Validated Skill Exchange Form:** Collects full name, email address, skill to teach, and skill to learn, with inline error messages for missing or invalid inputs.
- **Submission Success & LocalStorage:** Displays a confirmation message, saves submissions in browser LocalStorage, and supports resetting the form.
- **Supporting Sections:** Dedicated **How SkillSwap Works**, **Community**, and **Footer** sections.

---

## Dynamic Workflow & Architecture

![SkillSwap Dynamic Flowchart](assets/skillswap-flowchart.svg)

<details>
<summary><b>Interactive Main User Journey (Mermaid)</b></summary>

```mermaid
flowchart TD
    classDef userAction fill:#1E3A8A,stroke:#3B82F6,stroke-width:2px,color:#F8FAFC
    classDef uiComponent fill:#0F172A,stroke:#06B6D4,stroke-width:2px,color:#F8FAFC
    classDef decision fill:#312E81,stroke:#8B5CF6,stroke-width:2px,color:#F8FAFC
    classDef logic fill:#2E1065,stroke:#A78BFA,stroke-width:1.8px,color:#F8FAFC
    classDef storage fill:#064E3B,stroke:#10B981,stroke-width:2px,color:#F8FAFC
    classDef error fill:#4C0519,stroke:#F43F5E,stroke-width:2px,color:#F8FAFC

    Start(["User Visits SkillSwap Homepage"]):::userAction --> Load["Load Navbar, Hero Section & Intro Content"]:::uiComponent
    Load --> Home{"Homepage CTA Selection"}:::decision
    Home -->|Learn How It Works| How["How SkillSwap Works Section"]:::uiComponent
    Home -->|Explore Skills| Explore["Explore Skills Section"]:::uiComponent
    Home -->|Offer a Skill| FormStart["Skill Exchange Form"]:::uiComponent

    Explore --> Search["Enter Keyword / Select Category Filter"]:::userAction
    Search --> FilterProc["Filter skills.js Data"]:::logic
    FilterProc --> HasResults{"Matching Skills Found?"}:::decision
    HasResults -->|No| NoRes["Display No-Results Message"]:::error
    NoRes --> ClearBtn["Click Clear Filters"]:::userAction
    ClearBtn --> Explore
    HasResults -->|Yes| ShowCards["Display Filtered Skill Cards"]:::uiComponent
    ShowCards --> CardClick["Click a Skill Card"]:::userAction

    CardClick --> Modal["Open Skill Details Modal"]:::uiComponent
    Modal --> ModalAction{"Modal Action"}:::decision
    ModalAction -->|Close| ShowCards
    ModalAction -->|Proceed to Exchange| FormStart

    FormStart --> EnterData["Enter Name, Email, Teach & Learn Skills"]:::userAction
    EnterData --> Submit["Submit Form"]:::userAction
    Submit --> Validate{"Validation Passed?"}:::decision
    Validate -->|No| ShowErr["Display Inline Error Messages"]:::error
    ShowErr --> EnterData
    Validate -->|Yes| Confirm["Display Confirmation Message"]:::storage
    Confirm --> SaveLS[("Save to Browser LocalStorage")]:::storage
    SaveLS --> ResetOpt["Reset Form Option"]:::userAction
    ResetOpt -->|Reset| FormStart

    How --> Community["Community Section"]:::uiComponent
    Community --> Footer["Footer (Navigation & Info Links)"]:::uiComponent

