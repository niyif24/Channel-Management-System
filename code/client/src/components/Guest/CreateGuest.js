import {Layout} from "../Layout";
import {Typography} from "@mui/material";

export function CreateGuest() {
    return (
        <Layout>
            <div className={"content"}>
                <Typography variant="h4" fontWeight="bold" style={{margin:'25px 0px 25px 0px'}}>
                    Create Guest
                </Typography>
            </div>
        </Layout>
    )
}