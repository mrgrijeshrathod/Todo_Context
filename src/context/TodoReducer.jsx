export const todoReducer =(state,action)=>{


    switch(action.type){

case 'ADD_TODO':
    return{
        ...state,
        todos:[action.payload,...state.todos]
    }

    case "REMOVE_TODO":
        return{
            ...state,
            todos:state.todos.filter(item=>item.id !== action.payload)
        }

           case "EDIT_TODO":
        return{
            ...state,
           edit:{todo:action.payload,isEdit:true}
        }

    }
    
}














    // if (action.type==='REMOVE_TODO') {
        

    //     return{
    //         ...state,
    //         todos:state.todos.filter(item=>item.id!==action.payload)
    //     }
    // }else if (action.type==='ADD_TODO') {
    //     return{
    //         ...state,
    //         todos:[action.payload,...state.todos]
    //     }
        
    // }
// 