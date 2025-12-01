// import {useState} from "react"

// export default function App() {
//   const [dark, setdark] = useState(false);
  
//   const handleClick = () =>
//   {
//     setdark(!dark)
//     if (dark == false) {
//       document.body.style.background = "black"
//     }
//     else
//     { document.body.style.background = "white" }
//   }

//   return (
//     <div className="container">

//       <div className="steps">
//         <div className="step active">1</div>
//         <div className="line"></div>
//         <div className="step">2</div>
//         <div className="line"></div>
//         <div className="step">3</div>
//       </div>

//       <div className="form-box">
//         <h2>Step 1</h2>
//         <input type="text" placeholder="Name" />
//         <input type="email" placeholder="Email" />
//         <button>Next</button>
//       </div>
//         <br></br>
//       <div className="switch-box">
//         <input type="checkbox" id="switch" className="switch-input" />
//         <label htmlFor="switch" className="switch-label" onClick={()=>handleClick()}></label>
//       </div>
//     </div>
//   );
// }

// .container {
//   width: 350px;
//   margin: 50px auto;
//   font-family: Arial;
// }

// .steps {
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// }

// .step {
//   height: 35px;
//   width: 35px;
//   border-radius: 50%;
//   border: 2px solid #999;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-weight: bold;
//   background: #eee;
// }

// .step.active {
//   background: #4a90e2;
//   color: white;
//   border-color: #4a90e2;
// }

// .line {
//   flex: 1;
//   height: 2px;
//   background: #ccc;
// }

// .form-box {
//   margin-top: 30px;
//   padding: 20px;
//   border: 1px solid #eee;
//   border-radius: 10px;
// }

// .form-box input {
//   width: 100%;
//   margin-bottom: 15px;
//   padding: 10px;
//   border-radius: 5px;
//   border: 1px solid #aaa;
// }

// button {
//   width: 100%;
//   padding: 10px;
//   background: #4a90e2;
//   color: white;
//   border: none;
//   border-radius: 5px;
//   cursor: pointer;
// }


// .form-box{
//   background-color: white;
// }

// /* button */


// .switch-input {
//   display: none;
// }

// .switch-label {
//   width: 50px;
//   height: 25px;
//   background: #ccc;
//   border-radius: 20px;
//   display: block;
//   position: relative;
//   cursor: pointer;
// }

// .switch-label::after {
//   content: "";
//   width: 22px;
//   height: 22px;
//   background: white;
//   border-radius: 50%;
//   position: absolute;
//   top: 1.5px;
//   left: 1.5px;
//   transition: 0.2s;
// }

// /* When ON */
// .switch-input:checked~.switch-label {
//   background: #4caf50;
// }

// .switch-input:checked~.switch-label::after {
//   left: 26px;
// }