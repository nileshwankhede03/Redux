import { createSlice } from "@reduxjs/toolkit";

export const themeSlice = createSlice({
    name : "theme",
    initialState : {
        stateOfTheme : "light"
    },
    reducers : {
        changeThemeToLight : (state)=>{
            state.stateOfTheme = "light";
        },
        changeThemeToDark : (state)=>{
            state.stateOfTheme = "dark"
        }   
    }
})

export const {changeThemeToDark , changeThemeToLight } = themeSlice.actions;
// auto-generated action creators jo dispatch() me use hota h

export default themeSlice.reducer;
// to register in store