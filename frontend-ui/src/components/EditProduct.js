import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from 'react-router-dom';

function EditProduct() {
    const { id } = useParams();
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/products/${id}`)
            .then(res => {
                setName(res.data.name);
                setPrice(res.data.price);
            })
            .catch(err => console.error("Could not fetch product", err));
    }, [id]);

    const handleUpdate = (e) => {
        e.preventDefault();
        axios.put(`http://127.0.0.1:8000/api/products/${id}`, { name, price })
            .then(() => {
                alert("Product Updated Successfully!");
                navigate('/');
            })
            .catch(err => {
                console.error(err);
                alert("Update failed. Please check your data.");
            });
    };

    return (
        <div className="container mt-5">
            <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '500px' }}>
                <h2 className="mb-4 text-primary">
                    <i className="fa-solid fa-pen-to-square me-2"></i>Edit Product
                </h2>
                <form onSubmit={handleUpdate}>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Product Name</label>
                        <input 
                            className="form-control" 
                            value={name} 
                            onChange={e => setName(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Price ($)</label>
                        <input 
                            type="number" 
                            className="form-control" 
                            value={price} 
                            onChange={e => setPrice(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="d-flex justify-content-between mt-4">
                        <Link to="/" className="btn btn-secondary">
                            <i className="fa-solid fa-arrow-left me-1"></i> Back
                        </Link>
                        <button type="submit" className="btn btn-primary">
                            <i className="fa-solid fa-check me-1"></i> Update Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditProduct;