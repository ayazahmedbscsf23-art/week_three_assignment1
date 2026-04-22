import MyfirstCom from "./MyfirstCom"

export default function mycomponent1(){
    let isfirst = false
    if(isfirst){
          return(
        
            <MyfirstCom />
    )  
        }
    return(
        
        <p>
        
        this is my second component

        </p>
    )
}

import StudentTable from "./MyfirstCom"
export default function MyComponent1(){
    return(
    <StudentTable />
    )
}