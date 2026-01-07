import {MobileCard} from "./MobileCard.jsx";
import {useEffect, useState} from "react";
import {API_URL} from "../config/settings.js";

export const MobileList = () => {
    const [mobiles, setMobiles] = useState(null);

    useEffect(() => {
        const fetchMobiles = async () => {
            try {
                const response = await fetch(`${API_URL}/api/mobile`);
                const data = await response.json();
                setMobiles(data);
            } catch (error) {
                console.error("Error fetching mobile data: ", error);
            }
        }

        fetchMobiles();
    }, []);


    return (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mobiles &&  mobiles.map((m) => (
                <MobileCard key={m.id} mobile={m} />
            ))}
        </div>
    );
};