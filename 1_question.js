// Create a navigation bar where the active link is underlined with animation.

// export default function App() {
//     return (
//         <nav class="navbar">
//             <a href="#" class="nav-link active">Home</a>
//             <a href="#" class="nav-link">About</a>
//             <a href="#" class="nav-link">Services</a>
//             <a href="#" class="nav-link">Contact</a>
//         </nav>

//     );
// }

// .navbar{
//     display:flex;
//     gap:20px;
// }

// .nav-link{
//     position: relative;
//     text-decoration: none;
//     color: black;
//     font-size: larger;
// }

// .nav-link::after{
//     position: absolute;
//     content:"";
//     height:2px;
//     width:0;
//     bottom: 0;
//     background-color: black;
//     left:0;
//     /* transform:scaleX(0);
//     transition: transform 0.5s; */
//     transform: scaleX(0);
//         /* starting value */
//         transition: transform 0.5s ease;
//         /* will animate any change */
// }

// .nav-link:hover::after{
//     width:100%;
//     transform: scaleX(1);
// }
