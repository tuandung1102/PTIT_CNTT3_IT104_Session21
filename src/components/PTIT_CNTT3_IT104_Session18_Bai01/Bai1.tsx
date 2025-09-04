import React, { useReducer } from 'react'

export default function Bai1() {

    const State = {
        count:0
    }

    const countReducer = (state: any, action: any) => {
        if(action=='INCREASE'){
            return {count: state.count+1}
        }
          return state;  
    }

    const [state,dispatch] = useReducer(countReducer,State);
    const increase=()=>{
        dispatch('INCREASE')
    }

  return (
    <div>
      
      <h1>{state.count}</h1>
      <button onClick={increase}>Increase</button>
             
    </div>
  )
}
