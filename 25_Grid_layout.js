//Create a layout using CSS Grid named areas (header, sidebar, content, footer).

// export default function App() {
//     return (
//         <div className="grid-container">
//             <header className="header">Header</header>
//             <aside className="sidebar">Sidebar</aside>
//             <main className="content">Content</main>
//             <footer className="footer">Footer</footer>
//         </div>
//     );
// }

// .grid-container {
//     display: grid;
//     height: 100vh;
//     grid-template-areas:
//         "header header"
//         "sidebar content"
//         "footer footer";

//     grid-template-columns: 250px 1fr;
//     grid-template-rows: 70px 1fr 60px;
// }

// /* Assigning each area */
// .header {
//     grid-area: header;
//     background: #4c7df0;
//     color: white;
//     display: flex;
//     align-items: center;
//     justify-content: center;
// }

// .sidebar {
//     grid-area: sidebar;
//     background: #2a2a2a;
//     color: white;
//     padding: 20px;
// }

// .content {
//     grid-area: content;
//     background: #f4f4f4;
//     padding: 20px;
// }

// .footer {
//     grid-area: footer;
//     background: #4c7df0;
//     color: white;
//     display: flex;
//     align-items: center;
//     justify-content: center;
// }

// /* Responsive */
// @media (max-width: 600px) {
//     .grid-container {
//         grid-template-areas:
//             "header"
//             "sidebar"
//             "content"
//             "footer";

//         grid-template-columns: 1fr;
//         grid-template-rows: auto;
//     }
// }
