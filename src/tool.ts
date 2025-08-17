// src/tools.ts


export interface WeatherToolParams {
    city: string;
}


export class WeatherTool {
    /**
     * Fetches the current weather data for a specified city.
     * In a real application, this would call an external weather API.
     * @param params - An object containing the city.
     * @returns Weather data including city, temperature, and conditions.
     */
    public async getWeather(params: WeatherToolParams): Promise<{ city: string; temperature: string; conditions: string }> {
        const { city } = params;

        // Yahan aap ek real third-party weather API (jaise OpenWeatherMap) ko call kar sakte hain.
        // Abhi ke liye, hum ek dummy response return kar rahe hain.
        console.log(`Fetching weather for: ${city}`); // Console mein log karne ke liye

        // Simulate an asynchronous operation (like an API call)
        await new Promise(resolve => setTimeout(resolve, 500)); 

        const weatherData = {
            city: city,
            temperature: '28°C',
            conditions: 'Partly Cloudy'
        };

        return weatherData;
    }
}

/**
 * Interface for parameters required by the CalendarTool.
 */
export interface CalendarToolParams {
    title: string;
    date: string; // Format: YYYY-MM-DD
    time: string; // Format: HH:MM
}

/**
 * Class representing the Calendar Tool.
 * This tool can create new calendar events.
 */
export class CalendarTool {
    /**
     * Creates a new calendar event with the given details.
     * In a real application, this would interact with a calendar service API.
     * @param params - An object containing the event title, date, and time.
     * @returns Details of the created event.
     */
    public async createEvent(params: CalendarToolParams): Promise<{ id: number; title: string; date: string; time: string; message: string }> {
        const { title, date, time } = params;

        // Yahan aap Google Calendar API ya kisi aur calendar service ke API ko call kar sakte hain.
        // Abhi ke liye, hum ek dummy response return kar rahe hain.
        console.log(`Creating calendar event: ${title} on ${date} at ${time}`); // Console mein log karne ke liye

        // Simulate an asynchronous operation
        await new Promise(resolve => setTimeout(resolve, 500));

        const event = {
            id: Math.floor(Math.random() * 100000), // Unique ID generate karein
            title: title,
            date: date,
            time: time,
            message: 'Calendar event created successfully!'
        };

        return event;
    }
}
