//Build a CSS-only accordion with smooth expand/collapse.

// export default function App() {
//     return (
//         <div className="parent">
//              <input type="checkbox" id="check"/>
//              <div className="head">Food Grid <label htmlFor="check">\/</label></div>
//             <div className="accord">
//                 <div>Apple</div>
//                 <div>Orange</div>
//                 <div>berry</div>
//                 <div>grapes</div>
//             </div>
//         </div>
//     );
// }


// .accord{
//     display:none;
//     flex-direction: column;
//     padding-left: 15px;
//     height:auto;
//     width: auto;
//     background-color: rgb(188, 188, 188);
//     transition: max-height 1s ease 1s;
// }

// .parent{
//     margin:50px;
// }

// .head{
//     height: 25px;
//     border:solid gray;
//     border-radius: 10px;
//     display: flex;
//     justify-content: space-between;
//     padding:10px;
   
// }

// label{
//     border: none;
//     background:white;
//     cursor: pointer;
// }

// #check{
//    display: none;
// }

// #check:checked ~.accord{
//   display: flex;
// max-height: 200px;



// using React

// import {useState} from "react"

// export default function App() {
//     const [list, setlist] = useState(false);

//     const handleClick = () => {
//         setlist(!list);   
//     }

//     return (
//         <div className="parent">
//              <div className="head">Food Grid <button onClick={()=>handleClick()}>\/</button></div>
//             {list && <div className="accord">
//                 <div>Apple</div>
//                 <div>Orange</div>
//                 <div>berry</div>
//                 <div>grapes</div>
//             </div>}
//         </div>
//     );
// }




// Another way to do it 

// .accord {
//     display: flex;
//     flex-direction: column;
//     padding-left: 15px;
//     max-height: 0;
//     width: auto;
//     background-color: rgb(188, 188, 188);
//     transition: max-height 1s ease;
//     overflow: hidden;
// }

// .parent {
//     margin: 50px;
// }

// .head {
//     height: 25px;
//     border: solid gray;
//     border-radius: 10px;
//     display: flex;
//     justify-content: space-between;
//     padding: 10px;

// }

// label {
//     border: none;
//     background: white;
//     cursor: pointer;
// }

// #check {
//     display: none;
// }

// #check:checked~.accord {
//     max-height: 200px;
// }