import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  changeThemeToDark,
  changeThemeToLight,
} from '../redux/slices/themeSlice';

const Navbar = () => {
  const theme = useSelector((state) => state.theme.stateOfTheme);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Theme is : {theme}</h1>
      <button
        onClick={() => {
          dispatch(changeThemeToLight());
        }}
      >
        change Theme Light
      </button>
      <button
        onClick={() => {
          dispatch(changeThemeToDark());
        }}
      >
        change Theme Dark
      </button>
    </div>
  );
};

export default Navbar;
