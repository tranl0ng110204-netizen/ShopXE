import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  name:"",
  email:"",
  access_token:"",
  phone:"",
  address:"",
  avatar:"",
  id:"",
  isAdmin:false
}

export const userSlide = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      const {name,email,access_token,address = '',phone = "",avatar = '',_id="",isAdmin} = action.payload
      console.log("action", action)
      state.id = _id
      state.name = name || email
      state.email = email
      state.access_token = access_token
      state.phone = phone,
      state.address = address,
      state.avatar = avatar,
      state.isAdmin = isAdmin
    },
    clearUser: (state) => {
      state.id = ""
      state.name = "";
      state.email = "";
      state.access_token = "";
      state.address = '';
      state.phone = "";
      state.avatar = '',
      state.isAdmin = ""
    },
  },
})

export const { setUser, clearUser } = userSlide.actions
export default userSlide.reducer