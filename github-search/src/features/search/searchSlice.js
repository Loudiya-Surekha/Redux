import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
     "search/featchUsers",
     async (query, thunkAPI) =>{
        try{
            const res = await fetch(`https://api.github.com/search/users?q=${query}`);
            if(!res.ok) throw new Error("Failed to fetch users");
            const data = await res.json();
            return data.items|| [];
        } catch(err){
            return thunkAPI.rejectWithValue(err.message)
        }
     }
)

const searchSlice = createSlice({
    name : "search",
    initialState :{
         query: "",
         users:[],
         loading: false,
         error:null
    },
    reducers:{
        updateQuery(state, action){
            state.query = action.payload;
        }
    },
    extraReducers: (builder)=>{
        builder
        .addCase(fetchUsers.pending, (state)=>{
            state.loading= true;
            state.error= null;
            state.users=[];
        })
        .addCase(fetchUsers.fulfilled, (state, action)=>{
            state.loading=false
            state.users= action.payload;
        })
        .addCase(fetchUsers.rejected, (state,action)=>{
            state.loading=false;
            state.error = action.payload;
            state.users=[];
        });
    }
})

export const {updateQuery} = searchSlice.actions;
export default searchSlice.reducer;