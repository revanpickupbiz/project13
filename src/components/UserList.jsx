import React, {useState, useEffect} from "react";
import { Card, CardContent, Grid } from "@mui/material";
import { UserItem } from "./UserItem";
import axios from "axios";

export const UserList=()=>{
    const [data, setData] = useState([]);
    
    const getData=async()=>{
        const result = await axios.get("https://jsonplaceholder.typicode.com/users");
        
        setData(result.data);

    }

    useEffect(()=>{
        getData();
    },[])

    return(
        <Card sx={{bgcolor: "yellowgreen"}}>
            <CardContent>
                <Grid container spacing={2}>
                    {
                        data?.map((item)=>(
                            <Grid size={{md:4}}>
                            <Card>
                                <CardContent>
                                    <UserItem item={item} />
                                </CardContent>
                            </Card>
                            </Grid>
                        ))
                    }
                </Grid>
            </CardContent>
        </Card>
    )
}