//Design a progress bar that fills using CSS animation.

// export default function App() {
//   return (
//     <div className="container">
//       <div className="bar">
//        <div className="child"></div>
//       </div>
//     </div>
//   );
// }

// .bar{
//     height:20px;
//     width:300px;
//     border:solid;
//     border-radius: 10px;
//     margin:20px;
// }

// .child{
//     background-color: gold;
//     height:100%;
//     width:0;
//    animation:fill 3s linear forwards;
// }

// @keyframes fill{
//     from{
//         width:0%;
//     }

//     to{
//         width:60%;
//     }
// }

//  CASE-1

//  IMP to understand animation syntax

// Short answer (clear + exact):
// animation: is NOT order-less.
// It must follow a specific order, BUT some values are optional.
// ✅ Correct order (W3C)
// animation:
//   [ animation-name ]        ← required
//   [ animation-duration ]    ← required
//   [ animation-timing-function ] ?
//   [ animation-delay ] ?
//   [ animation-iteration-count ] ?
//   [ animation-direction ] ?
//   [ animation-fill-mode ] ?
//   [ animation-play-state ] ?

// 📌 The rule:

// First value must be the name

// Second must be the duration

// The rest can come in any order, but only among the optional values.

// Example you wrote:
// animation: fill 3s linear forwards;

// Breakdown:

// fill → animation-name

// 3s → animation-duration

// linear → animation-timing-function

// forwards → animation-fill-mode

// ✔ Valid
// ✔ Missing properties use defaults (delay=0s, iteration-count=1, etc.)
// ❌ But this is NOT valid:
// animation: 3s fill linear forwards;

// (because name MUST come before duration)

// 🔥 Final conclusion:

// Name → duration must be first and in that order.

// Other values (timing-function, delay, iteration, direction, fill-mode, play-state) can appear in any order after that.

// Any property you don’t write → browser uses default values.

// ✔ Correct.

// CASE-2

//but what if i only want childd to raaise and parent should not and also what if i want both to raise but parent should have less width than child theen what is in this case

// Here are the two cases, explained simply:

// ✅ CASE 1 — Only child should animate
// Then only child must have animation, parent should NOT.
// .child {
//   animation: fillChild 3s linear forwards;
// }

// @keyframes fillChild {
//   from { width: 0%; }
//   to   { width: 60%; }
// }

// ✔ Parent will stay normal
// ✔ Only child fills

// ✅ CASE 2 — Both should animate, but with different widths
// Then you must create two DIFFERENT keyframes, one for each.
// Example:
// .child {
//   animation: childFill 3s linear forwards;
// }

// .parentBar {
//   animation: parentFill 3s linear forwards;
// }

// @keyframes childFill {
//   from { width: 0%; }
//   to   { width: 60%; }
// }

// @keyframes parentFill {
//   from { width: 0%; }
//   to   { width: 30%; } /* smaller width */
// }

// ✔ Child fills to 60%
// ✔ Parent fills to 30%
// ✔ No conflict, because keyframe names are different

// ⭐ SUPER SHORT SUMMARY

// If only child animates → Give animation only to child

// If both animate differently → Make two separate keyframes

// Want me to create a full working React + CSS example for both cases?
