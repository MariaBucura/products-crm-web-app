import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './ProductFilter.css'
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

export function ProductFilter({ categorySearch, setCategorySearch, typeSearch, setTypeSearch, minimumSearch, setMinimumSearch, maximumSearch, setMaximumSearch }: any
) {

    const [categoryInput, setCategoryInput] = useState<string>("")
    const [itemType, setItemType] = useState<string>("");
    const [minimumPrice, setMinimumPrice] = useState<string>("");
    const [maximumPrice, setMaximumPrice] = useState<string>("");

    return (
        <div className="filter-area">
            <div className="product-filters margin-top-50">
                <div className="filter-column">
                    <div className="input-label">Category</div>
                    <div className="filter-input-group">
                        <input className='form-input margin-bottom-20' type="text" value={categoryInput} onChange={(e) => {
                            setCategoryInput(e.target.value);
                        }} />
                        <div className="filter-input-button" onClick={() => {

                            setCategorySearch(categoryInput);
                            sessionStorage.setItem("category", categorySearch);
                        }}>
                            <FontAwesomeIcon icon={faSearch} />
                        </div>
                    </div>
                    <div className="input-label">Item type</div>
                    <div className="filter-input-group">
                        <input type="text" className="form-input margin-bottom-20" value={itemType} onChange={(e) => {
                            setItemType(e.target.value);
                        }} />
                        <div className="filter-input-button" onClick={() => {

                            setTypeSearch(itemType);
                            sessionStorage.setItem("type", typeSearch);
                        }}>
                            <FontAwesomeIcon icon={faSearch} />
                        </div>
                    </div>

                </div>
                <div className="filter-column">
                    <div className="input-label">Minimum price</div>
                    <div className="filter-input-group">
                        <input type="text" className="form-input margin-bottom-20" value={minimumPrice} onChange={(e) => {
                            setMinimumPrice(e.target.value);
                        }} />
                        <div className="filter-input-button" onClick={() => {

                            setMinimumSearch(minimumPrice);
                            sessionStorage.setItem("minimum", minimumSearch);
                        }}>
                            <FontAwesomeIcon icon={faSearch} />
                        </div>
                    </div>
                    <div className="input-label">Maximum price</div>
                    <div className="filter-input-group">
                        <input type="text" className="form-input margin-bottom-20" value={maximumPrice} onChange={(e) => {
                            setMaximumPrice(e.target.value);
                        }} />
                        <div className="filter-input-button" onClick={() => {

                            setMaximumSearch(maximumPrice);
                            sessionStorage.setItem("maximum", maximumSearch);
                        }}>
                            <FontAwesomeIcon icon={faSearch} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}