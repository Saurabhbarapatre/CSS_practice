// My solution to make tooltip

// export default function App() {
//   return (
//     <div className="tooltip">     <div className="head">Hover me </div>
//       <span className="tooltip-text">This is a tooltip</span>
//       <span className="triangle"></span>
//     </div>
//   );
// }

// .head{
//     position: relative;
// }

// .tooltip-text{
//     position: absolute;
//     background-color: black;
//     color: white;
//     padding:10px;
//     border-radius: 10px;
//     margin-top: 6px;
//     margin-left: 1px;
//     visibility: hidden;
// }

// .triangle{
//     position: absolute;
//     border-right:10px solid transparent;
//     height:0px;
//     width:0px;
//     border-bottom: 10px solid;
//     border-top: 10px solid transparent ;
//     top:3px;
//     margin-top: 4px;
//     border-width: 15px;
//     margin-left: 2px;;
//     visibility: hidden;
// }

// .head:hover ~.tooltip-text{
//     visibility: visible;
// }

// .head:hover ~.triangle{
//     visibility: visible;
// }



// According to question use after before

// export default function App() {
//   return (
//     <div className="tooltip">
//       Hover me
//       <span className="tooltip-text">This is a tooltip</span>
//     </div>
//   );
// }


// .tooltip {
//     position: relative;
//     display: inline-block;
//     border-bottom: 1px dotted black;
// }

// .tooltip-text {
//     visibility: hidden;
//     background: black;
//     color: white;
//     padding: 5px 10px;
//     border-radius: 5px;
//     top:100%;
//     position: absolute;
//     left:50%;
//     transform: translateX(-50%);
//     white-space: nowrap;

//     opacity: 0;
//     transition:  opacity 0.2s ease;
// }

// /* ▼ ADDING ARROW USING ::before AND ::after */
// .tooltip-text::before,
// .tooltip-text::after {
//     content: "";
//     position: absolute;
//     left: 50%;
//     transform: translateX(-50%);
//     border-style: solid;
// }

// /* outer arrow (for slight border glow) */
// .tooltip-text::before {
//     top: -8px;
//     border-width: 8px 8px 0 8px;
//     border-color: black transparent transparent transparent;
// }

// /* inner arrow */
// .tooltip-text::after {
//     top: -7px;
//     border-width: 7px 7px 0 7px;
//     border-color: black transparent transparent transparent;
// }

// .tooltip:hover .tooltip-text {
//     visibility: visible;
//     opacity: 1;
// }
