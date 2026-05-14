import Notebook from './components/notebook-pure'

export default function App() {
  return <Notebook />
}

// import { useEffect, useMemo, useState } from "react";

// const STORAGE_KEY = "weekend-checklist-v1";
// const COUNT = 10;

// function loadState() {
//   try {
//     const raw = localStorage.getItem(STORAGE_KEY);
//     if (!raw) return null;
//     const parsed = JSON.parse(raw);
//     if (!Array.isArray(parsed) || parsed.length !== COUNT) return null;
//     const ok = parsed.every(
//       (row) =>
//         row &&
//         typeof row.completed === "boolean" &&
//         typeof row.notes === "string"
//     );
//     return ok ? parsed : null;
//   } catch {
//     return null;
//   }
// }

// function defaultItems() {
//   return Array.from({ length: COUNT }, () => ({
//     completed: false,
//     notes: "",
//   }));
// }

// export default function App() {
//   const [items, setItems] = useState(() => loadState() ?? defaultItems());

//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
//   }, [items]);

//   const percent = useMemo(() => {
//     const done = items.filter((i) => i.completed).length;
//     return Math.round((done / COUNT) * 100);
//   }, [items]);

//   function setRow(index, patch) {
//     setItems((prev) =>
//       prev.map((row, i) => (i === index ? { ...row, ...patch } : row))
//     );
//   }

//   return (
//     <div className="app">
//       <header className="header">
//         <h1 className="title">Weekend checklist</h1>
//         <div className="progress-wrap" aria-label={`${percent}% complete`}>
//           <div className="progress-track">
//             <div
//               className="progress-fill"
//               style={{ width: `${percent}%` }}
//             />
//           </div>
//           <span className="progress-label">{percent}%</span>
//         </div>
//       </header>

//       <ul className="list">
//         {items.map((row, index) => (
//           <li key={index} className="row">
//             <label className="check-label">
//               <input
//                 type="checkbox"
//                 checked={row.completed}
//                 onChange={(e) =>
//                   setRow(index, { completed: e.target.checked })
//                 }
//               />
//               <span className={row.completed ? "label-text done" : "label-text"}>
//                 Weekend {index + 1}
//               </span>
//             </label>
//             <input
//               type="text"
//               className="notes"
//               placeholder="Notes…"
//               value={row.notes}
//               onChange={(e) => setRow(index, { notes: e.target.value })}
//               aria-label={`Notes for Weekend ${index + 1}`}
//             />
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
