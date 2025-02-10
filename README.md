Talent Profile Mini-App

This project is a simple and functional web application called Talent Profile Mini-App. It allows users to input their details and select career roles that align with their interests. The app is designed using React and styled with CSS for a clean, user-friendly interface.

Features

User Form:

Collects user details such as First Name, Last Name, Age, and Interests.

Role Selection:

Users can choose one or more career roles (e.g., Software Developer, UX Designer, etc.) from a list.

Profile Display:

Displays the user's information and selected roles in a structured format after submission.

Project Structure

project-root
├── src
│   ├── components
│   │   ├── RoleSelection.jsx
│   │   ├── UserForm.jsx
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── public
│   ├── index.html
├── .gitignore
├── package.json
├── README.md

How to Run the Project

Prerequisites

Node.js (v18 or later)

npm or yarn

Installation Steps

Clone the repository:

git clone <repository-url>
cd talent-profile

Install dependencies:

npm install

Start the development server:

npm start

Open your browser and navigate to:

http://localhost:3000

Usage

Fill in User Details:

Enter your first name, last name, age, and interests in the form provided.

Select Career Roles:

Choose one or more roles from the available list.

View Talent Profile:

Once submitted, your details and selected roles will be displayed in a neat and formatted layout.

Technologies Used

React: For building the user interface.

CSS: For styling the components and layout.

JavaScript: For implementing interactivity and logic.

File Descriptions

App.js: The main component handling the app's routing and logic.

UserForm.jsx: Component for capturing user details.

RoleSelection.jsx: Component for selecting career roles.

App.css: Styles for the application.

index.js: Entry point for rendering the React app.

Challenges and Decisions

Ensured alignment and a clean interface by using structured CSS.

Simplified role selection logic to enhance user experience.

Kept the project modular and components reusable.

Future Improvements

Add a backend to save user data persistently.

Introduce animations for better user experience.

Add filtering logic to recommend roles based on user interests.

License

This project is open-source and available under the MIT License.

