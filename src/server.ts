// src/server.ts

import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import { WeatherTool, CalendarTool, WeatherToolParams, CalendarToolParams } from './tool.js'; // Tools classes ko import karein

const app = express();
const port = 3000;

// Initialize tool instances
const weatherTool = new WeatherTool();
const calendarTool = new CalendarTool();

// Middleware
app.use(bodyParser.json());

// Main server endpoint (Health Check)
app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'MCP Server is running! 🚀' });
});


app.post('/tools/get_weather', async (req: Request<{}, {}, WeatherToolParams>, res: Response) => {
    const { city } = req.body;

    if (!city) {
        return res.status(400).json({ error: 'City parameter is required.' });
    }

    try {
        // WeatherTool class method ko call karein
        const weatherData = await weatherTool.getWeather({ city });
        res.json(weatherData);
    } catch (error) {
        console.error("Error fetching weather:", error);
        res.status(500).json({ error: "Failed to fetch weather data." });
    }
});

// Endpoint for Calendar Tool
app.post('/tools/create_calendar_event', async (req: Request<{}, {}, CalendarToolParams>, res: Response) => {
    const { title, date, time } = req.body;

    if (!title || !date || !time) {
        return res.status(400).json({ error: 'Title, date, and time are required parameters.' });
    }

    try {
        // CalendarTool class method ko call karein
        const event = await calendarTool.createEvent({ title, date, time });
        res.json(event);
    } catch (error) {
        console.error("Error creating calendar event:", error);
        res.status(500).json({ error: "Failed to create calendar event." });
    }
});

/*
  -------------------- SERVER STARTUP --------------------
*/

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
