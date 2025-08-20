import React, { createContext, useContext, useReducer } from 'react';

const AlumniContext = createContext();

const initialState = {
  alumni: [],
  savedAlumni: [],
  searchResults: [],
  selectedAlumni: null,
  filters: {
    batch: '',
    department: '',
    location: '',
    company: ''
  }
};

const alumniReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ALUMNI':
      return { ...state, alumni: [...state.alumni, action.payload] };
    case 'UPDATE_ALUMNI':
      return {
        ...state,
        alumni: state.alumni.map(a => 
          a.id === action.payload.id ? action.payload : a
        )
      };
    case 'DELETE_ALUMNI':
      return {
        ...state,
        alumni: state.alumni.filter(a => a.id !== action.payload)
      };
    case 'SAVE_ALUMNI':
      return {
        ...state,
        savedAlumni: [...state.savedAlumni, action.payload]
      };
    case 'UNSAVE_ALUMNI':
      return {
        ...state,
        savedAlumni: state.savedAlumni.filter(a => a.id !== action.payload)
      };
    case 'SET_SEARCH_RESULTS':
      return { ...state, searchResults: action.payload };
    case 'SET_SELECTED_ALUMNI':
      return { ...state, selectedAlumni: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'LOAD_DATA':
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export const AlumniProvider = ({ children }) => {
  const [state, dispatch] = useReducer(alumniReducer, initialState);

  return (
    <AlumniContext.Provider value={{ state, dispatch }}>
      {children}
    </AlumniContext.Provider>
  );
};

export const useAlumni = () => {
  const context = useContext(AlumniContext);
  if (!context) {
    throw new Error('useAlumni must be used within AlumniProvider');
  }
  return context;
};
