# LinkedIn Landing Page Recreation

An educational, frontend-only recreation of the LinkedIn desktop landing page built with React. This project reproduces the visual structure of the LinkedIn feed, including the header, profile card, central post feed, recommendation sidebar, puzzles panel, and messaging bar.

The implementation focuses on layout accuracy, spacing, typography, color, reusable components, and the presentation of a realistic long-form social feed.

## Project Overview

The page is organized into a three-column desktop layout:

- A left profile and navigation section
- A central feed with a post composer and 50 posts
- A right sidebar with daily puzzles, feed recommendations, and footer links

The project is a UI clone rather than a functional LinkedIn application. Its content, reactions, profile details, and navigation elements are presented as static interface mockups.

## Project Objectives

- Recreate the appearance and structure of the LinkedIn landing page
- Practice component-based development with React
- Reproduce desktop UI sections using JSX and CSS
- Display at least 50 posts in the central feed for a realistic scrolling experience
- Improve skills in layout composition, reusable props, image handling, and visual styling
- Build a polished portfolio project suitable for frontend education and demonstration

## 50-Post Feed Requirement

The central feed contains **50 individual post cards**.

Each post is currently defined explicitly in `src/components/PostsList.jsx` and rendered through the reusable `PostCard` component. Posts include:

- Author name and profile image
- Professional role
- Connection status
- Posting time
- Optional Follow or Connect button
- Post text
- Optional post image
- Likes, comments, repost counts, and share icon

The cards do not use an array and `map()` method; the 50 posts are manually declared as separate `PostCard` components.

## Main UI Sections

### Header

The header includes:

- LinkedIn logo
- Search input
- Home, Network, Jobs, Messaging, and Notifications navigation
- Profile menu
- Business navigation
- Premium promotion

### Left Section

The left column includes:

- User profile card and banner
- Profile name, role, and location
- Premium promotion
- Profile-viewer and post-impression counts
- Saved items, groups, newsletters, and events

### Middle Feed

The central column includes:

- For You and Network tabs
- A static “Start a post” composer
- Video, Photo, and Write article options
- A sort-by control
- 50 post cards

### Right Section

The right column includes:

- Daily puzzles
- Recommended accounts and companies
- A view-all recommendations link
- LinkedIn-style footer and legal links

### Bottom Messaging Bar

A fixed-style messaging bar recreates the LinkedIn bottom messaging interface with profile status and messaging controls.

## Technologies Used

- React 19
- React DOM
- Vite
- JavaScript
- JSX
- Regular CSS (the project does not use Tailwind CSS)
- ESLint
- React Icons (imported by the source components)

React Icons is used throughout the interface for navigation, media, social, and utility icons.

## Component-Based Architecture

The interface is divided into reusable React components:

- `LandingPage` combines the header, main content, and messaging bar
- `Header` renders the top navigation
- `Hero` organizes the left, middle, and right columns
- `LeftSection` renders the profile sidebar
- `MiddleSection` renders the feed controls and post list
- `PostsList` contains the 50 feed entries
- `PostCard` provides the reusable layout for individual posts
- `RightCard` renders puzzles, recommendations, and footer content
- `BottomBar` renders the messaging bar

Component-specific JSX imports component-specific CSS files, allowing layout styles to remain separated by interface area.

## Project Structure

```text
linkedin_project/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── css/
│   │   │   ├── bottom_bar.css
│   │   │   ├── goldcontainer.css
│   │   │   ├── header.css
│   │   │   ├── hero.css
│   │   │   ├── landing_page.css
│   │   │   ├── left4thWrapper.css
│   │   │   ├── leftsection.css
│   │   │   ├── middlesection.css
│   │   │   ├── postcard.css
│   │   │   ├── profilePic.css
│   │   │   └── rightcard.css
│   │   ├── BottomBar.jsx
│   │   ├── GoldContainer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LeftCard.jsx
│   │   ├── LeftSection.jsx
│   │   ├── Left_4th_wrapper.jsx
│   │   ├── MiddleSection.jsx
│   │   ├── PostCard.jsx
│   │   ├── PostsList.jsx
│   │   ├── ProfilePic.jsx
│   │   └── RightCard.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Installation and Setup

### Prerequisites

- Node.js
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

## Current Scope and Limitations

This project is currently a frontend visual recreation. The following features are not implemented:

- Authentication or user accounts
- Post creation and editing
- Real posting, commenting, reposting, sharing, liking, or following
- API or backend integration
- Database storage
- Real-time updates
- Functional search
- Working navigation routes
- Live LinkedIn puzzles or recommendations
- Responsive behavior based on media queries

The interface elements are primarily static JSX and CSS. Buttons and controls are visual representations and do not currently perform data-changing actions.

## Future Improvements

Possible future enhancements include:

- Declaring and maintaining all icon dependencies in `package.json`
- Refactoring the 50 cards into reusable post data rendered with JavaScript array methods
- Adding responsive layouts for tablets and mobile screens
- Implementing functional post, reaction, follow, and search interactions
- Adding routing and separate page views
- Introducing form validation for the post composer and search field
- Loading post data from a local JSON file or external API
- Improving accessibility with keyboard navigation and stronger ARIA support
- Adding automated component and layout tests

## Educational Disclaimer

This project is an independent educational reconstruction of a LinkedIn-style interface. It is not affiliated with, endorsed by, or officially connected to LinkedIn or Microsoft.

LinkedIn and its related trademarks belong to their respective owners. All recreated names, images, and interface elements are used solely for learning and portfolio demonstration.
