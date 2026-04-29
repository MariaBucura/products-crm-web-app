import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './AddForm.css'
import { faCaretDown, faPlus, faX } from '@fortawesome/free-solid-svg-icons'
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import type { Type } from '../../Types/IType';
import type { Category } from '../../Types/ICategory';
import { useNavigate } from 'react-router-dom';

export function AddForm({setIsOpen}: any) {

    const [closing, steClosing] = useState(false);
    const [categoryDropdown, setCategoryDropdown] = useState(false);
    const [typeDropdown, setTypeDropdown] = useState(false);
    const [files, setFiles] = useState<string[]>([]);
    const [uploads, setUploads] = useState<File[]>([]);

    const [categories, setCategories] = useState<Category[]>([]);
    const [types, setTypes] = useState<Type[]>([]);

    const [name, setName] = useState<string>("");
    const [type, setType] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [costPrice, setCostPrice] = useState<string>("");
    const [markup, setMarkup] = useState<string>("");
    const [description, setDescription] = useState<string>("");

    const [filteredTypes, setFilteredTypes] = useState<Type[]>([]);
    const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

    const [error, setError] = useState<string>("");

    const navigate = useNavigate();

    useEffect(() => {
        const FetchData = async () => {
            const categoryRes = await axios.get("http://localhost:8000/category", {
                withCredentials: true
            });
            const TypeRes = await axios.get("http://localhost:8000/type", {
                withCredentials: true
            });

            setCategories(categoryRes.data);
            setTypes(TypeRes.data);
        }

        FetchData();

    }, [])

    useEffect(() => {

        var filtered = types;
        
        if(type){
            filtered = types.filter(element => element.name.toLowerCase().includes(type.toLowerCase()));
        }

        setFilteredTypes(filtered);
    }, [type]);

    useEffect(() => {
        var filtered = categories;

        if(category){
            filtered = categories.filter(element => element.name.toLowerCase().includes(category.toLowerCase()));
        }

        setFilteredCategories(filtered);

    }, [categories])

    const toggleForm = () => {
        steClosing(true);
        setTimeout(() => {
            document.body.classList.remove('no-scroll');
            setIsOpen(false);
        }, 380);
    }

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const filesList = e.target.files
        const uploadList = uploads;

        if(filesList){
            for(var i = 0; i < filesList.length; i++){
            const objectUrl = URL.createObjectURL(filesList[i]);
            setFiles(prev => [...prev, objectUrl]);
            uploadList.push(filesList[i]);
        }
        }

        setUploads(uploadList);

    }

    const handleRemoveImage = (i: number) => {
        const updatedFiles = files.filter((element, index) => index != i);
        const updatedUploads = uploads.filter((element, index) => index != i);
        setFiles(updatedFiles);
        setUploads(updatedUploads);
    }

    const handleSetValue = (name: string, setDropdown: React.Dispatch<React.SetStateAction<boolean>>, setValue: React.Dispatch<React.SetStateAction<string>>) => {
        setDropdown(false);
        setValue(name);
    }

    const handleFiltered = (value: string, setDropdown: React.Dispatch<React.SetStateAction<boolean>>, setValue: React.Dispatch<React.SetStateAction<string>>) => {
        setDropdown(true);
        setValue(value);
    }

    const toggleDropdown = (dropdown:boolean, setDropdown: React.Dispatch<React.SetStateAction<boolean>>) => {
        setDropdown(!dropdown);
    }

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("Name", name);
        formData.append("Category", category);
        formData.append("Type", type);
        formData.append("CostPrice", String(Number(costPrice)));
        formData.append("Markup", String(Number(markup)));
        formData.append("Description", description);

        Array.from(uploads).forEach(element => formData.append("files", element));

        const product = await axios.post("http://localhost:8000/product", formData, {
            withCredentials: true
        }).catch(err => console.log(err));

        navigate('/products');

    }

    return (
        <div className="form-background">
            <form className={`add-form-container ${closing ? "closing" : ""}`} onSubmit={handleAddProduct}>
                <div className="add-contents">
                    <div className="form-action-close">
                        <div className="close-button" onClick={() => toggleForm()}>
                            <FontAwesomeIcon icon={faX} />
                        </div>
                    </div>
                    <div className="form-label margin-bottom-30">Add product</div>
                    <div className="add-input margin-bottom-20">
                        <div className="input-group">
                            <div className="form-input-label margin-bottom-10">Product Name</div>
                            <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                    </div>
                    <div className="add-input margin-bottom-20 flex-container">
                        <div className="input-group flex-input">
                            <div className="form-input-label margin-bottom-10 ">Category</div>
                            <div className='drop-input'>
                                <input type="text" className="form-input" value={category} onChange={(e) => handleFiltered(e.target.value, setCategoryDropdown, setCategory)}/>
                                {categoryDropdown && <div className="select-dropdown">
                                    {filteredCategories.map((element, index) => (
                                        <div key={index} className="dropdown-element" onClick={() => handleSetValue(element.name, setCategoryDropdown, setCategory)}>
                                        {element.name}
                                    </div>
                                    ))}
                                </div>}
                                <div className="drop-button" onClick={() => toggleDropdown(categoryDropdown, setCategoryDropdown)}>
                                    <FontAwesomeIcon icon={faCaretDown}/>
                                </div>
                            </div>
                        </div>
                        <div className="input-group flex-input">
                            <div className="form-input-label margin-bottom-10">Subcategory</div>
                            <div className='drop-input'>
                                <input type="text" value={type} onChange={(e) => handleFiltered(e.target.value, setTypeDropdown, setType)} className="form-input" />
                                {typeDropdown && <div className="select-dropdown">
                                    {filteredTypes.map((element, index) => (
                                        <div key={index} className="dropdown-element" onClick={() => handleSetValue(element.name, setTypeDropdown, setType)}>
                                        {element.name}
                                    </div>
                                    ))}
                                </div>}
                                <div className="drop-button" onClick={() => toggleDropdown(typeDropdown, setTypeDropdown)}>
                                    <FontAwesomeIcon icon={faCaretDown}/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="add-input margin-bottom-20 flex-container">
                        <div className="input-group flex-input">
                            <div className="form-input-label margin-bottom-10 ">Cost Price</div>
                            <div className='drop-input'>
                                <input type="text" className="form-input" value={costPrice} onChange={(e) => setCostPrice(e.target.value)}/>
                                
                            </div>
                        </div>
                        <div className="input-group flex-input">
                            <div className="form-input-label margin-bottom-10">Markup</div>
                            <div className='drop-input'>
                                <input type="text" className="form-input" value={markup} onChange={(e) => setMarkup(e.target.value)} />
                                
                            </div>
                        </div>
                    </div>
                    <div className="add-input margin-bottom-20">
                        <div className="input-group">
                            <div className="form-input-label margin-bottom-10">Description</div>
                            <textarea className='form-input textarea-input' value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                        </div>
                    </div>
                    <div className="add-input">
                        <div className="input-group">
                            <div className="form-input-label margin-bottom-10">Images</div>
                            <div className="drop-area">
                                {files.length > 0 ? 
                                <div className="image-grid-area">
                                    <div className="image-grid">
                                    {files.map((element, index) => (
                                        <div className="grid-image-container">
                                            <img src={element} alt="link" className="grid-image" />
                                            <div className="close-button grid-close-button" onClick={() => handleRemoveImage(index)}><FontAwesomeIcon icon={faX}/></div>
                                        </div>
                                    )) }
                                    <div className="grid-image-container">
                                        <div className="add-button grid-button">
                                            <FontAwesomeIcon icon={faPlus}/>
                                            <input type="file" multiple className="image-input" onChange={(e) => handleFileUpload(e)} />
                                        </div>
                                    </div>
                                </div>
                                </div>
                                :
                                <div className="drop-image-button">
                                   <FontAwesomeIcon icon={faPlus} className='plus-icon'/> Add images
                                   <input type="file" className='image-input' multiple onChange={(e) => handleFileUpload(e)} />
                                </div> 
                                }
                            </div>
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