import React, { useState } from "react";
import Calendar from "./components/Calendar";
import "./App.css";


export default function App() {
const [date, setDate] = useState("2022-10-03");


return (
<div className="app-container">
<Calendar date={date} />
</div>
);
}