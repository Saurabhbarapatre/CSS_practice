// ❗ VERY IMPORTANT

// CSS does NOT work like JavaScript conditions (true/false → run this or that).
// CSS selectors only select elements. They do not decide “if false then do X”.

// CSS doesn’t have logic flow.

// ⭐ How CSS selector actually works
// Selector:
// input:not(:placeholder-shown) ~ .modal

// This selector simply means:

// “Find .modal ONLY when there exists an input that matches
// not(:placeholder-shown) AND is followed by .modal.”

// If the input matches → CSS applies
// If the input does NOT match → CSS does not apply, not even “false”.

// ❓ So what is happening?
// Case 1 — Input is EMPTY

// placeholder-shown = true
// not(:placeholder-shown) = false

// So the selector does NOT match anything.

// Result:
// .modal does NOT get display: block.

// 👉 CSS simply ignores that rule.

// ***************************************************#*****************************************************

// Case 2 — User TYPES something

// placeholder-shown = false
// not(:placeholder-shown) = true

// Now the selector matches .modal.

// So CSS applies this rule:

// display: block;

// *****************************************************#*******************************************************

// IMP

// Here is the simple, clear explanation of how this animation works:

// ✅ How this dots animation works
// 1. .dot::after starts empty
// content: "";
// animation: dots 1s steps(4) infinite;

// content: "" → initially show nothing

// animation: dots 1s steps(4) infinite means:

// animation: dots

// Use the keyframes named dots.

// 1s

// The full cycle (empty → . → .. → ... → ....) takes 1 second.

// steps(4)

// This is very important.

// Instead of smooth animation, it jumps in 4 steps.

// These steps match your keyframe points (0%, 25%, 50%, 75%, 100%).

// Without steps(4) the content would flicker because CSS can't smoothly animate content values.
// steps(4) creates a jump at each quarter of the animation.

// infinite

// Repeats forever.

// ✅ 2. Keyframes change the content at each step
// @keyframes dots {
//   0%   { content: ""; }
//   25%  { content: "."; }
//   50%  { content: ".."; }
//   75%  { content: "..."; }
//   100% { content: "...."; }
// }

// This means:

// Animation %	What it shows
// 0%	"" (nothing)
// 25%	.
// 50%	..
// 75%	...
// 100%	....
// ✅ 3. How it plays together

// Animation Timeline (1 second total):

// Time	Step	Output
// 0ms	Step 1	""
// 250ms	Step 2	.
// 500ms	Step 3	..
// 750ms	Step 4	...
// 1000ms	Step 5	.... (end of animation, then loop again)

// This keeps repeating.

// 🔥 In simple words

// @keyframes tells what text to show at every stage.

// steps(4) tells CSS jump between stages instead of smooth animation.

// 1s infinite makes it loop.

//Make text appear with a typing animation using keyframes.

// export default function App() {
//   return (
//     <div className="container">
//       <div className="box">
//         <input type="text" id="type" placeholder="font"/>
//         <label htmlfor="type" className="tp" >typing</label>
//         <label htmlfor="type" className="dot" ></label>
//       </div>
//     </div>
//   );
// }

// input:not(:placeholder-shown)~.tp {
//     visibility: visible;
// }

// input:not(:placeholder-shown)~.dot {
//     visibility: visible;
// }

// .tp {
//     visibility: hidden;
//     position: relative;
//     font-size: x-small;
// }

// .dot {
//     visibility: hidden;
//     width: 20px;
// }



//  .dot::before{
//     content:"";
//     animation: dots 1s steps(8) infinite;
// }  



//  @keyframes dots {
//     0% {
//         content: "";
//     }

//     25% {
//         content: ".";
//     }

//     50% {
//         content: "..";
//     }

//     75% {
//         content: "...";
//     }

//     100% {
//         content: "....";
//     }
// } 