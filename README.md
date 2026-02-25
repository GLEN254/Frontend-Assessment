Frontend Assessment – Knowledge Club UI
Project Overview

This project recreates the provided design using HTML, CSS, JavaScript, and Bootstrap 5. The objective was to match the layout as closely as possible while ensuring responsiveness across desktop, tablet, and mobile devices.

The implementation focuses on:

Proper use of Bootstrap’s grid system and components

Clean, well-structured code

Responsive layout across all screen sizes

JavaScript interactivity

Organized Git commits reflecting development stages

Technologies Used

HTML5

CSS3

JavaScript (Vanilla JS)

Bootstrap 5 (CDN)

Bootstrap Icons (for WhatsApp icon)

Project Structure
frontend-assessment/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
└── README.md

The project follows separation of concerns:

HTML handles structure

CSS handles styling

JavaScript handles behavior

Development Stages
1. Project Initialization

Created folder structure

Linked Bootstrap CDN

Linked custom CSS and JavaScript files

Initialized Git repository

Structured commits logically to reflect progress

2. Layout Construction Using Bootstrap

The layout was built using Bootstrap’s responsive grid system.

Main layout container:

col-12 col-sm-10 col-md-8 col-lg-5

This ensures:

Full width on mobile

Slight margin on small screens

Centered layout on tablet

Narrow card-style layout on desktop

The design mimics a mobile application interface centered within larger screens.

3. Profile Section Implementation

The top profile section was built using Bootstrap flex utilities:

Image aligned to the left

Name and description aligned to the right

Responsive image resizing

Controlled spacing using Bootstrap utility classes

Flexbox was used to maintain alignment consistency across all screen sizes.

4. Stats Grid Implementation

The stats section includes four tiles with:

Profile image on the left

Name aligned to the right of the image

Numeric stat displayed below

Distinct background colors per tile

Bootstrap grid (col-6) ensures two tiles per row on all screen sizes.

To fix mobile overflow issues where names extended beyond the card boundaries, the following techniques were applied:

Flexbox container with min-width: 0

Controlled text overflow

Optional ellipsis handling

Responsive font scaling

This ensured names remain inside their tiles across all breakpoints.

5. Info Section Styling

The highlighted info banner was styled to match the design:

Gradient background

Strong typography hierarchy

Rounded corners

Controlled padding

Proper contrast for readability

Responsive font sizing adjustments were added for smaller screens.

6. Membership Sections (Foundation & Economy)

Each membership section includes:

Distinct header background color

Dark body content area

Click-to-toggle reveal functionality

JavaScript was implemented to toggle visibility:

function toggleMembership(id) {
    const element = document.getElementById(id);
    element.style.display =
        element.style.display === "block" ? "none" : "block";
}

This provides basic interactivity while keeping the implementation lightweight.

7. Modal and Form Validation

A Bootstrap modal was implemented for membership interaction.

Basic form validation ensures:

Name field is not empty

Email field is not empty

User receives feedback upon submission

The validation logic is handled in script.js.

8. Footer Implementation

The footer was added inside the main card to:

Match the design’s bottom strip

Maintain rounded bottom corners

Preserve card integrity

Ensure responsiveness

The layout uses flexbox to allow the footer to remain at the bottom when content height varies.

9. Floating WhatsApp Button

A floating WhatsApp button was implemented using:

position: fixed

High z-index

Circular styling

Hover effect

Responsive scaling for smaller screens

The button was placed outside all grid containers to avoid layout disruption.

Responsiveness Strategy

The project was built with a mobile-first approach and tested across breakpoints:

Mobile (<576px)

Full-width layout

Reduced font sizes

Controlled spacing

No horizontal scrolling

Stats remain two per row

Text overflow handled properly

Tablet (576px–991px)

Centered card layout

Optimized spacing

Proper scaling of components

Desktop (≥992px)

Narrow centered card

Added shadow for visual separation

Maintained mobile-app style layout

CSS techniques used:

min-height: 100vh

Flexbox column layout

Responsive media queries

Bootstrap utility classes

Overflow handling to prevent layout breaking

Accessibility Considerations

Alt attributes added to images


Semantic HTML structure

Proper color contrast

Performance Considerations

CDN-based Bootstrap for simplicity

Minimal JavaScript footprint

Organized CSS to avoid redundancy

No inline styles

Testing

Tested using Chrome DevTools device simulation:

Small mobile screens

Tablet view

Desktop (1440px and above)

Verified:

No horizontal overflow

Proper card alignment

Toggle functionality works

Modal opens and validates properly


How to Run

Clone the repository

Open index.html in a browser

No build tools required

Conclusion

This project demonstrates:

Strong understanding of Bootstrap grid system

Effective use of Flexbox for layout control

Handling of common mobile overflow issues

Clean separation of structure, style, and behavior

Organized Git workflow

Fully responsive implementation

The development process focused on replicating the provided design accurately while maintaining scalability and clean code standards.
