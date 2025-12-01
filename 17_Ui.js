//Create a complete responsive dashboard layout (sidebar + topbar + cards).

// export default function App() {
//   return (
//     <div className="dashboard">
//       <aside className="sidebar">
//         <h2>Menu</h2>
//         <ul>
//           <li>Dashboard</li>
//           <li>Analytics</li>
//           <li>Settings</li>
//         </ul>
//       </aside>

//       <div className="main">
//         <header className="topbar">
//           <h1>My Dashboard</h1>
//         </header>

//         <div className="cards">
//           <div className="card">Card 1</div>
//           <div className="card">Card 2</div>
//           <div className="card">Card 3</div>
//           <div className="card">Card 4</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* Layout container */
// .dashboard {
//   display: flex;
//   min-height: 100vh;
//   font-family: Arial;
// }

// /* Sidebar */
// .sidebar {
//   width: 220px;
//   background: #1f1f1f;
//   color: white;
//   padding: 20px;
// }

// .sidebar ul {
//   list-style: none;
//   padding: 0;
//   margin-top: 20px;
// }

// .sidebar li {
//   margin-bottom: 15px;
//   cursor: pointer;
// }

// /* Main content area */
// .main {
//   flex: 1;
//   background: #f4f4f4;
// }

// /* Topbar */
// .topbar {
//   background: white;
//   padding: 15px 20px;
//   border-bottom: 1px solid #ccc;
// }

// /* Cards grid */
// .cards {
//   padding: 20px;
//   display: grid;
//   gap: 20px;
//   grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
// }

// .card {
//   background: white;
//   padding: 30px;
//   border-radius: 10px;
//   box-shadow: 0 0 5px rgba(0,0,0,0.1);
// }

// /* Responsive (mobile) */
// @media (max-width: 768px) {
//   .dashboard {
//     flex-direction: column;
//   }

//   .sidebar {
//     width: 100%;
//     text-align: center;
//   }
// }
