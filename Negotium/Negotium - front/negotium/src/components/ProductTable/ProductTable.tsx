import { faCaretLeft, faCaretRight, faPlus } from '@fortawesome/free-solid-svg-icons'
import './ProductTable.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { AddForm } from '../AddForm/AddForm'
import type { Product } from '../../Types/IProduct'
import type React from 'react'
import { useState } from 'react'

type productHandleType = {
    filteredProducts: Product[];
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>
}

export function ProductTable ({filteredProducts, products, setProducts}: productHandleType) {

    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const toggleForm = () => {
        document.body.classList.add("no-scroll");
        setIsOpen(true);
    }


    const handleSort = (order: string) => {
        if (order == 'ascending'){
            const sorted = products.sort((a, b) => a.salePrice - b.salePrice);
            setProducts(sorted);
        }else if (order == 'descending'){
            const sorted = products.sort((a, b) => b.salePrice - a.salePrice);
            setProducts(sorted);
        }

        setIsDropdownVisible(false);
    }


    return (
        <div className="product-table-container margin-top-50">

            {isOpen && <AddForm setIsOpen={setIsOpen}></AddForm>
            }

            <div className="table-elements-container">
                <div className="table-filters">
                    <div className="table-options margin-bottom-20">
                        <div className="filter-button margin-right-20" onMouseEnter={() => setIsDropdownVisible(true)} onMouseLeave={() => setIsDropdownVisible(false)}>
                            Sort by
                            {isDropdownVisible && (
                                <div className="filter-drop">
                                    <div className="filter-option" onClick={() => handleSort('ascending')}>
                                        price - ascending
                                    </div>
                                    <div className="filter-option" onClick={() => handleSort('descending')}>
                                        price - descending
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="add-button" onClick={() => toggleForm()}>
                            <FontAwesomeIcon icon={faPlus} />
                        </div>
                    </div>
                </div>
                <table className="product-table">
                    <tr>
                        <th className='header-cell'>
                            SKU
                        </th>
                        <th className='header-cell'>
                            Name
                        </th>
                        <th className='header-cell'>
                            Category
                        </th>
                        <th className='header-cell'>
                            Type
                        </th>
                        <th className='header-cell'>
                            Sale Price
                        </th>
                        <th className='header-cell table-image'>
                            Image
                        </th>
                    </tr>
                    {filteredProducts.map((element, index) => (
                        <tr key={index}>
                            <td className="table-cell">
                                {element.SKU}
                            </td>
                            <td className="table-cell">
                                {element.name}
                            </td>
                            <td className="table-cell">
                                {element.categoryName}
                            </td>
                            <td className="table-cell">
                                {element.typeName}
                            </td>
                            <td className="table-cell">
                                {element.salePrice}
                            </td>
                            <td className="table-cell image-cell">
                                <div className="product-image" style={{
                                    backgroundImage: `url(${element.images[0]})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}>

                                </div>
                            </td>
                        </tr>
                    ))}

                </table>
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