import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
    "posts/fetchPosts",
    async ()=>{
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if(!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
    }
);

const postsSlice = createSlice({
    name: "posts",
    initialState:{
        items: [],
        filter:'',
        loading:false,
        error:null
    },
    reducers: {
        setFilter: (state, action) =>{
            state.filter = action.payload;
        }, 
    },
        extraReducers :(builder)=>{
            builder
            .addCase (fetchPosts.pending, (state)=>{
                state.loading  = true;
                state.error  = null;
            })
            .addCase(fetchPosts.fulfilled, (state, action)=>{
                state.loading= false;
                state.items= action.payload;
            })
            .addCase(fetchPosts.rejected, (state, action)=>{
                state.loading = false;
                state.error= action.error.message;
            })
        }
})

export const {setFilter} =postsSlice.actions;
export default postsSlice.reducer;