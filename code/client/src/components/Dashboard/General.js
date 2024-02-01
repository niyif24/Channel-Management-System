import React from "react";
import {DropDown} from "./Dashboard";
import {Charts} from "./Dashboard";
export function General({children}) {
    return (
        <div>
            <div className="section-body-item">
                <DropDown/>
            </div>
            <div className="section-body-item">
                <Charts/>
                
            </div>
        </div>

    )
}