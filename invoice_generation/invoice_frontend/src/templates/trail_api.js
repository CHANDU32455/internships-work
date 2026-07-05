import React from "react";
import { useState, useEffect } from "react";

export default function Trailapi() {
    const [data, setdata] = useState({
        name: '',
        position: '',
    });
    useEffect(() => {
        fetch('/api').then((res) =>
            res.json().then((data) => {
                setdata({
                    name: data.name,
                    position: data.position,
                });
            })
        );
    }, []);
    return (
        <div>
            <h1>api page</h1>
            <p>{data.name}</p>
            <p>{data.position}</p>
            <DataApi />
        </div>
    )
}

function DataApi() {
    const [gotten, setgotten] = useState({
        name: '',
        age: 0,
        date: '',
        programming: '',
    });
    useEffect(() => {
        fetch('/api/data').then((res) =>
            res.json().then((gotten) => {
                setgotten({
                    name : gotten.Name,
                    age : gotten.Age,
                    date: gotten.Date,
                    programming : gotten.programming,
                });
            })
        );
    }, []);
    return (
        <div>
            <h1>gotten data from /api/data</h1>
            <p>{gotten.name}</p>
            <p>{gotten.age}</p>
            <p>{gotten.date}</p>
            <p>{gotten.programming}</p>
        </div>
    )
}