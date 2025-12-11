// pages/ListPage.js (using internal inline styles)
'use client'

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native-web';

// Define the data structure again for clarity
type formDatas = {
    id: number; 
    name: string;
    email: string;
    phone: string;
    career: string;
    address: string;
    notes: string;
}

const API_URL = 'http://localhost:3003/fakeformData';

const ListPage = () => {
    const [formDataList, setFormDataList] = useState<formDatas[]>([]);
    const [error, setError] = useState<string | null>(null);
    

    //  Read
    const fetchFormData = async () => {
        setError(null);
        try {
            const response = await fetch(API_URL, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            setFormDataList(data); 

        } catch (err: any) {
            console.error("Error fetching data:", err);
            setError("Failed to load data. Please check if the JSON server is running.");
        }
    };

    useEffect(() => {
        fetchFormData();
    }, []);  
    const cardStyle = {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        borderLeftWidth: 5,
        borderLeftColor: '#7b1fa2', 
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    };

    if (error) {
        return (
            <View>
                <Text style={{ fontSize: 16, color: 'red', fontWeight: 'bold' }}>Error: {error}</Text>
            </View>
        );
    }

    return (
        <ScrollView 
            contentContainerStyle={{
                padding: 30,
                backgroundColor: '#f9f9f9',
            }}
        >
            {/* <Text style={headerStyle*/}

            {formDataList.length === 0 ? (
                <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginTop: 20 }}>No data found yet. Submit a form first!</Text>
            ) : (
                formDataList.map((item) => (
                    <View key={item.id} style={cardStyle}>    
                        <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 8, color: '#7b1fa2' }}>
                            Entry ID: {item.id}
                        </Text>
                        
                        <Text style={{ fontSize: 14, marginBottom: 4 }}>
                            <Text style={{fontWeight: 'bold'}}>Name:</Text> {item.name}
                        </Text>
                        <Text style={{ fontSize: 14, marginBottom: 4 }}>
                            <Text style={{fontWeight: 'bold'}}>Email:</Text> {item.email}
                        </Text>
                        <Text style={{ fontSize: 14, marginBottom: 4 }}>
                            <Text style={{fontWeight: 'bold'}}>Phone:</Text> {item.phone}
                        </Text>
                        <Text style={{ fontSize: 14, marginBottom: 4 }}>
                            <Text style={{fontWeight: 'bold'}}>Career:</Text> {item.career}
                        </Text>
                        <Text style={{ fontSize: 14, marginBottom: 4 }}>
                            <Text style={{fontWeight: 'bold'}}>Address:</Text> {item.address}
                        </Text>
                        <Text style={{ fontSize: 14, marginBottom: 4 }}>
                            <Text style={{fontWeight: 'bold'}}>Notes:</Text> {item.notes}
                        </Text>
                    </View>
                ))
            )}
        </ScrollView>
    );
};

export default ListPage;