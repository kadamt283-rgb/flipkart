import React from 'react';
import { Link } from 'react-router-dom';
import MetaData from './Layouts/MetaData';

const ComingSoon = () => {
    return (
        <>
            <MetaData title="Coming Soon | Flipkart" />
            <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4 px-4 bg-white m-4 rounded-sm shadow-md">
                <img
                    draggable="false"
                    className="w-80 h-auto object-contain"
                    src="https://rukminim1.flixcart.com/www/800/800/promos/16/05/2019/d405a711-21dc-4f6b-90f1-0bc571b60912.png?q=90"
                    alt="Coming Soon"
                />
                <h1 className="text-2xl font-medium mt-4">Coming Soon!</h1>
                <p className="text-gray-500 text-center max-w-md">
                    We're working hard to bring this feature to life. Stay tuned for updates!
                </p>
                <Link
                    to="/"
                    className="mt-2 px-12 py-2.5 bg-primary-blue text-white font-medium rounded-sm shadow hover:shadow-lg uppercase text-sm"
                >
                    Back to Home
                </Link>
            </div>
        </>
    );
};

export default ComingSoon;
