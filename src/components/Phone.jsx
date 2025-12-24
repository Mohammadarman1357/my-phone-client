import React from 'react';
import { useLoaderData } from 'react-router';

const Phone = () => {
    const phone = useLoaderData();
    return (
        <div>
            <h2>{phone.name}</h2>
            <h2>{phone.brand}</h2>
            <h2>{phone.price}</h2>
        </div>
    );
};

export default Phone;