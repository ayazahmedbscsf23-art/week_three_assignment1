
export function ColorItem(props) {
  return <li>{props.mycolor}</li>;
}


export default function MyColors() {
  return (
    <div>
      <a className="Red">Red</a>
      <br />
      <a className="Blue">Blue</a>
       <br />
      <a className="Green">Green</a>
    </div>
  );
}
