import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function AddProduct() {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://127.0.0.1:8000/api/products', { name, price })
            .then(() => {
                alert("Product Saved Successfully!");
                navigate('/');
            })
            .catch(err => {
                // This prevents the red screen and shows a clean alert instead
                console.error(err);
                alert("Error: " + (err.response?.data?.message || "Check your backend logs"));
            });
    };

    return (
        <div className="card shadow-sm p-4 mx-auto" style={{maxWidth: '500px'}}>
            <h2 className="mb-4 text-primary">Add New Product</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Product Name</label>
                    <input className="form-control" placeholder="Enter name" onChange={e => setName(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Price ($)</label>
                    <input type="number" className="form-control" placeholder="0.00" onChange={e => setPrice(e.target.value)} required />
                </div>
                <div className="d-flex justify-content-between">
                    <button type="button" onClick={() => navigate('/')} className="btn btn-secondary">
                        <i className="fa-solid fa-arrow-left me-1"></i> Back
                    </button>
                    <button type="submit" className="btn btn-primary">
                        <i className="fa-solid fa-save me-1"></i> Save Product
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddProduct;