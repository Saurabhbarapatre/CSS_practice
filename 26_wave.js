//Make a wave animation using keyframes and clip-path.

// export default function App() {
//     return (
//         <div className="wave-container">
//             <div className="wave"></div>
//         </div>
//     );
// }

// .wave-container {
//     position: relative;
//     width: 100%;
//     height: 200px;
//     background: #4facfe;
//     /* sky color */
//     overflow: hidden;
// }

// /* The animated wave */
// .wave {
//     position: absolute;
//     bottom: 0;
//     width: 200%;
//     height: 100%;
//     background: #00c3ff;

//     animation: waveMove 4s linear infinite;

//     clip-path: polygon(0% 70%,
//             10% 60%,
//             20% 70%,
//             30% 60%,
//             40% 70%,
//             50% 60%,
//             60% 70%,
//             70% 60%,
//             80% 70%,
//             90% 60%,
//             100% 70%,
//             100% 100%,
//             0% 100%);
// }

// @keyframes waveMove {
//     0% {
//         transform: translateX(0);
//     }

//     100% {
//         transform: translateX(-50%);
//     }
// }