// IMP to understand how  absolute elements works

// Here is the exact reason in simple words:

// ❌ Why “siblings stick to parent” is NOT true

// Because normal elements follow normal document flow.
// Absolute elements follow absolute positioning rules.

// ✅ Case 1 — face-1 is INSIDE .cube
// <div className="cube">
//   <div className="face-1">Front</div>
// </div>

// .cube { position: relative; }
// .face-1 { position: absolute; }

// ✔ The absolute child positions inside the cube because:

// Absolute element always positions relative to the nearest positioned ancestor.

// .cube has position: relative, so it becomes that ancestor.

// So it stays inside the box visually.

// ✅ Case 2 — face-1 is OUTSIDE .cube
// <div className="cube"></div>
// <div className="face-1">Front</div>

// face-1 is now a sibling, not a child.

// ✔ So two things happen:

// 1. It is NOT positioned relative to .cube

// Because .cube is no longer its parent.

// 2. As an absolute element with NO positioned ancestor,

// It now positions relative to the viewport, NOT the cube.

// 3. After cube → face-1 appears normally in flow

// Because siblings always appear:

// cube first
// then face-1

// Even though face-1 is positioned absolutely, its original place in flow is still after the cube, so visually it appears after it.

// 🔥 FINAL SIMPLE LINE
// **Absolute child stays inside parent.

// Absolute sibling never stays inside.**

// That’s why your answer was NO.

// Example

// befor positon absolute

// _________________________________
// | font                           |
// | back                           |
// |                                |
// |________________________________|

// after front absolute

// font______________________________
// | back                           |   // font sits on the top of box top left corner by default
// |                                |   // back takes font posotion as font is No longer in nomral document flow of html
// |                                |
// |________________________________|
