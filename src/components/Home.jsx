import React from "react";
import { Grid, Link } from "@mui/material";
import { UserList } from "./UserList";

export const Home=()=>{
    return(
        <Grid container spacing={3} align="center">
            <Grid size={{md:12}}>
                <UserList />
            </Grid>
            <Grid size={{md:4}}>
                Blogs
            </Grid>
            <Grid size={{md:4}}>
                Comments
            </Grid>
            <Grid size={{md:6}}>
                Products
            </Grid>
            <Grid size={{md:6}}>
                Prudct Details
            </Grid>
        </Grid>
    )
}