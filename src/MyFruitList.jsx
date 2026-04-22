
import fruititem  from "./FruitItem"
let myFruits=["Apple","orange","Grapes"]



export default function MyFruitList(props){
    return(
        myFruits.map(fruititem=><li>{fruititem}</li>)      
    )
}
