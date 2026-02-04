// import{useContext} from 'react'
// import{userContext} from '../../context/userContext' 

// export default function Dashboard(){
//     const {user} = useContext(userContext)
//     return(
//         <div>
//             <h1>Dashboard</h1>
//             {!!user && (<h2>hi {user.name}! </h2>)}
//         </div>
//     )
// }

import { useContext } from 'react'
// Make sure this name matches exactly what you exported in your context file
import { userContext } from '../../context/userContext' 

export default function Dashboard() {
    // FIX: Pass 'userContext' (the data) into 'useContext' (the hook)
    const { user } = useContext(userContext) 

    return (
        <div>
            <h1>Dashboard</h1>
            {/* The !!user check is great! It prevents errors if user is null */}
            {!!user && (<h2>hi {user.name}! </h2>)}
        </div>
    )
}