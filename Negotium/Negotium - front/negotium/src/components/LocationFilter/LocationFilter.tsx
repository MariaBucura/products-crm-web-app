export const LocationFilter = () => {
    return (
        <div className="filter-area">
            <div className="product-filters margin-top-50">
                <div className="filter-column">
                    <div className="input-label">Country</div>
                    <input className='form-input margin-bottom-20' type="text" />
                    <div className="input-label">City</div>
                    <input type="text" className="form-input" />
                </div>
                
            </div>
        </div>
    )
}