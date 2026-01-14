import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ProductList() {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const deleteProduct = (id) => {
        if(window.confirm("Are you sure you want to delete this?")) {
            axios.delete(`http://127.0.0.1:8000/api/products/${id}`)
                .then(() => {
                    // Refresh the list after deleting
                    setProducts(products.filter(p => p.id !== id));
                })
                .catch(err => console.log(err));
        }
    };

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/products').then(res => setProducts(res.data));
    }, []);

    return (
        <div>
            <h2>Product List</h2>
            <div className="mb-3">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search products by name..." 
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <table className="table table-hover shadow-sm border">
                <thead className="table-light">
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(p => (
                        <tr key={p.id}>
                            <td className="align-middle">{p.name}</td>
                            <td className="align-middle fw-bold text-success">${p.price}</td>
                            <td className="text-center">
                                <Link to={`/edit/${p.id}`} className="btn btn-outline-primary btn-sm me-2">
                                    <i className="fa-solid fa-pen-to-square"></i> Edit
                                </Link>
                                <button onClick={() => deleteProduct(p.id)} className="btn btn-outline-danger btn-sm">
                                    <i className="fa-solid fa-trash"></i> Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductList;