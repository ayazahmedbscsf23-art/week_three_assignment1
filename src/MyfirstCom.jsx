// export default function (){
//     return(
//         <p>
//             this is first component
//         </p>
//     )
// }

// import { createRoot } from "react-dom/client";


// const root = createRoot(document.getElementById("root"));

// root.render();
export default function StudentTable() {
  const students = [
    { name: "Ali", marks: 78, result: "pass" },
    { name: "Ahmed", marks: 32, result: "fail" },
    { name: "Tooba", marks: 53, result: "pass" }
  ];

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Marks</th>
          <th>Result</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <tr key={index}>
            <td>{student.name}</td>
            <td>{student.marks}</td>
            <td>{student.result}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

