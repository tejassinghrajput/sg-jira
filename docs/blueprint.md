# **App Name**: SIMS Front-End Prototype

## Core Features:

- User Authentication Simulation: Simulates user login based on roles defined in `users.json`, controlling UI element visibility and actions.
- Dashboard Analytics: Displays project status, open tickets, QA health metrics, and recent activity in interactive chart and list formats, sourced from the provided static data.
- Project & Module Navigation: Enables users to navigate projects, modules, and sub-modules using a dynamic tree-view. The associated ticket views will be dynamically updated using a tool (LLM).
- Kanban Board: Displays tickets organized by status (To Do, In Progress, In QA, Done) in a Kanban board, dynamically filtered based on the selected module or sub-module. Includes ticket cards with Jira key, title, assignee avatar, and type icon.
- Ticket Details Modal: Provides a detailed view of selected tickets, including descriptions, status, assignee, type, linked tickets, and test cases. Offers role-based actions (e.g., Testers can change test case status and report bugs).
- Admin Page: Provides user and project management interfaces (User Management, Project Management) with simulated role editing capabilities, accessible only to Administrators.

## Style Guidelines:

- Primary color: HSL-derived vibrant blue (#29ABE2) to represent trust, stability, and efficiency in line with the business-centric theme.
- Background color: Light gray (#F5F7FA), a desaturated tone of the primary, ensuring a clean and professional backdrop that doesn't distract from the data-rich interface.
- Accent color: A cooler analogous blue (#2979FF), contrasting in saturation to highlight key interactive elements and CTAs without overwhelming the primary color.
- Body and headline font: 'Inter', a sans-serif typeface, offering a clean, modern aesthetic suitable for both headers and body text.
- Use react-icons to represent the state (Story, Bug, etc). Icons should follow a consistent style, using filled icons for primary actions and outlined icons for secondary actions.
- Employ a consistent grid system throughout the application, ensuring content is well-aligned and spaced. Use Tailwind CSS spacing utilities to maintain visual harmony.
- Incorporate subtle transitions and animations for user interactions (e.g., modal open/close, status changes) to enhance the user experience without being distracting.