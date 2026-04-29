import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faX } from '@fortawesome/free-solid-svg-icons'
import React, { useState } from 'react';
import axios from 'axios';

import { useNavigate } from 'react-router-dom';

export function AddLocationForm({setIsOpen}: any) {

    const [closing, steClosing] = useState(false);

    const [name, setName] = useState<string>("");
    const [country, setCountry] = useState<string>("");
    const [city, setCity] = useState<string>("");
    const [street, setStreet] = useState<string>("");

    const [error, setError] = useState<any>();

    const navigate = useNavigate();

    const toggleForm = () => {
        steClosing(true);
        setTimeout(() => {
            document.body.classList.remove('no-scroll');
            setIsOpen(false);
        }, 380);
    }

    const handleAddLocation = async (e: React.FormEvent) => {
        e.preventDefault();

        try{
            const location = await axios.post("http://localhost:8000/location", {
            Name: name,
            Country: country,
            City: city,
            Street: street
        }, {
            withCredentials: true
        });

        navigate("/locations", { replace: true });
        }catch(err){
            setError(err);
        }

    }

    return (
        <div className="form-background">
            <form className={`add-form-container ${closing ? "closing" : ""}`} onSubmit={handleAddLocation}>
                <div className="add-contents">
                    <div className="form-action-close">
                        <div className="close-button" onClick={() => toggleForm()}>
                            <FontAwesomeIcon icon={faX} />
                        </div>
                    </div>
                    <div className="form-label margin-bottom-30">Add location</div>
                    <div className="add-input margin-bottom-20">
                        <div className="input-group">
                            <div className="form-input-label margin-bottom-10">Location Name</div>
                            <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                    </div>
                    <div className="add-input margin-bottom-20 flex-container">
                        <div className="input-group flex-input">
                            <div className="form-input-label margin-bottom-10 ">Country</div>
                            <div className='drop-input'>
                                <input type="text" className="form-input" value={country} onChange={(e) => setCountry(e.target.value)}/>
                                
                                
                            </div>
                        </div>
                        <div className="input-group flex-input">
                            <div className="form-input-label margin-bottom-10">City</div>
                            <div className='drop-input'>
                                <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="form-input" />
                                
                               
                            </div>
                        </div>
                    </div>
                    <div className="add-input margin-bottom-20">
                        <div className="input-group">
                            <div className="form-input-label margin-bottom-10">Street</div>
                            <input type="text" className="form-input" value={street} onChange={(e) => setStreet(e.target.value)} />
                        </div>
                    </div>
                    <div className="add-options">
                        <button type='submit' className="form-button">Add</button>
                    </div>
                </div>
            </form>
        </div>
    )
}