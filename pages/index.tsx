import React from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { API_BASE_URL } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        ALX Listing App
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          title="Cozy Cottage"
          imageUrl="/assets/placeholder.jpg"
          description="A quiet retreat in the woods."
        />
        <Card
          title="Modern Apartment"
          imageUrl="/assets/placeholder.jpg"
        />
        <Card
          title="Beachside Bungalow"
          imageUrl="/assets/placeholder.jpg"
        />
      </div>
      <div className="mt-8 text-center">
        <Button label="Load More Listings" onClick={() => alert('Loading…')} />
      </div>
    </div>
  );
};

export default HomePage;