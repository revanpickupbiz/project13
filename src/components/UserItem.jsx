import React from "react";
import { Grid, Typography } from "@mui/material";

export const UserItem=({item})=>{
    return(
        <Grid container spacing={3} sx={{height: 150}}>
            <Grid size={{md: 12}}>
                <Typography variant="h5">{item.name}</Typography>
            </Grid>
            <Grid size={{md:6}}>
                {item.email}
            </Grid>
            <Grid size={{md:6}}>
                {item.phone}
            </Grid>
            <Grid size={{md:12}}>
                {item.address.suite}, {item.address.street}, {item.address.city}-{item.address.zipcode} 
            </Grid>
        </Grid>
    )
}