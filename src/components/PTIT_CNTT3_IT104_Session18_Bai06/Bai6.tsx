import React, { useReducer } from 'react';

const initialState = {
  gender: 'Nam'
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_GENDER':
      return { ...state, gender: action.payload };
    default:
      return state;
  }
};

export default function Bai6() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (event) => {
    dispatch({ type: 'UPDATE_GENDER', payload: event.target.value });
  };

  return (
    <div>
      <div>
        <label>
          <input
            type="radio"
            value="Nam"
            checked={state.gender === 'Nam'}
            onChange={handleChange}
          /> Nam
        </label>
      </div>
      <div>
        <label>
          <input
            type="radio"
            value="Nữ"
            checked={state.gender === 'Nữ'}
            onChange={handleChange}
          /> Nữ
        </label>
      </div>
      <div>
        <label>
          <input
            type="radio"
            value="Khác"
            checked={state.gender === 'Khác'}
            onChange={handleChange}
          /> Khác
        </label>
      </div>
      <p>Selected gender: {state.gender}</p>
    </div>
  );
}