import { useEffect, useState } from "react";
import { LocationFilter } from "../components/LocationFilter/LocationFilter"
import { LocationTable } from "../components/LocationTable/LocationTable"
import axios from "axios";
import type { Location } from "../Types/ILocation";

export const Locations = () => {

    const [locations, setLocations] = useState<Location[]>([]);

    useEffect(() => {
        const fetchLocations = async () => {
            const result = await axios.get("http://localhost:8000/location", {
                withCredentials: true
            });
            
            setLocations(result.data);
        }

        fetchLocations();
    }, [])

    return (
        <div className="filter-area">
            <LocationFilter></LocationFilter>
            <LocationTable
            locations = {locations}
            setLocations = {setLocations}
            ></LocationTable>
        </div>
    )
}