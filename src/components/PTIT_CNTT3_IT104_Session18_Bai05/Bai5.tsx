import React, { useReducer } from 'react'

const initialState = {
  inputValue: ''
}

const inputReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_INPUT':
      return { ...state, inputValue: action.payload }
    default:
      return state
  }
}

export default function Bai5() {
  const [state, dispatch] = useReducer(inputReducer, initialState)

  const handleInputChange = (e) => {
    dispatch({ type: 'UPDATE_INPUT', payload: e.target.value })
  }

  return (
    <div>
        <p>{state.inputValue}</p>
      <input 
        type="text" 
        value={state.inputValue} 
        onChange={handleInputChange}
      />
    </div>
  )
}