import { faCaretLeft, faCaretRight, faPlus } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import React, { useEffect, useState } from "react"
import type { Location } from "../../Types/ILocation";
import axios from "axios";
import './LocationTable.css'
import { AddLocationForm } from "../AddLocationForm/AddLocationForm";

type locationHandleType = {
    locations: Location[],
    setLocations: React.Dispatch<React.SetStateAction<Location[]>>
}

export function LocationTable({ locations, setLocations }: locationHandleType) {

    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const toggleForm = () => {
        document.body.classList.add("no-scroll");
        setIsOpen(true);
    }

    return (
        <div className="product-table-container margin-top-50">
            {isOpen && <AddLocationForm setIsOpen={setIsOpen}></AddLocationForm>
                        }
            <div className="table-elements-container">
                <div className="table-filters">
                    <div className="table-options margin-bottom-20">
                        <div className="filter-button" onMouseEnter={() => setIsDropdownVisible(true)} onMouseLeave={() => setIsDropdownVisible(false)}>
                            Sort by
                            {isDropdownVisible && (
                                <div className="filter-drop">
                                    <div className="filter-option">
                                        price - ascending
                                    </div>
                                    <div className="filter-option">
                                        price - descending
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="add-button margin-left-20" onClick={() => toggleForm()}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                    </div>
                </div>
                <div className="table-box">
                    <table className="product-table">
                        <tr>
                            <th className="header-cell">
                                Date created / Modified
                            </th>
                            <th className='header-cell'>
                                Name
                            </th>
                            <th className='header-cell'>
                                Country
                            </th>
                            <th className='header-cell'>
                                City
                            </th>
                            <th className='header-cell'>
                                Address
                            </th>
                        </tr>
                        {locations.map((location, index) => (
                            <tr key={index}>
                                <td className="table-cell">
                                    {location.createdAt}
                                </td>
                                <td className='table-cell'>
                                    {location.name}
                                </td>
                                <td className="table-cell">
                                    {location.country}
                                </td>
                                <td className="table-cell">
                                    {location.city}
                                </td>
                                <td className="table-cell">
                                    {location.street}
                                </td>
                            </tr>
                        ))}
                    </table>
                </div>
                <div className="table-controls-container margin-top-20">
                    <div className="table-button">
                        <FontAwesomeIcon icon={faCaretLeft} />
                    </div>
                    <div className="table-button">
                        1
                    </div>
                    <div className="table-button">
                        <FontAwesomeIcon icon={faCaretRight} />
                    </div>
                </div>
            </div>
        </div>
    )
}