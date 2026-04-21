import { Button } from '@heroui/react';
import React from 'react';

const Homepages = () => {
    return (
        <div>
            <h3 className = "font-bold text-green-300">Hello Ui</h3>
            <Button variant='secondary'>Hero Btn</Button>
            <Button variant='outline'>Hero ui</Button>
            <Button variant='danger-soft'>Hero me</Button>
            
        </div>
    );
};

export default Homepages;