## FloraDesk

**FloraDesk** is a plant inventory management dashboard designed for a nursery. It helps manage plant stocks, track inventory value, and monitor local weather conditions.

### Features

* Dashboard
    - Number of plants
    - Stock volume
    - Stock value
* Inventory (CRUD)
    - Create
    - Update
    - Delete (with confirmation message)
    - Notify user of low stock (volume of 5 or below)
* Search & Filter
    - Search by common or scientific name
    - Filter by plant type
* Weather
    - Retrieve current weather data for a specified city via the Open-Meteo API.
* Data storage
    - Store updated stock information in localStorage.
* Responsive
    - Optimised for desktop, tablet and mobile.
### Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- JSON
- LocalStorage
- Open-Meteo API

### Getting Started

#### 1. Clone the repository

```bash
git clone https://github.com/iaboudou/FloraDesk
cd floradesk
```

#### 2. Run the project

Since the application loads local JSON data, use a local development server.

For example:

```bash
python3 -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

### Project Structure

```text
floradesk/
├── plants.json
├── index.html
├── style.css
├── main.js
└── README.md
```

### Weather API

FloraDesk uses [Open-Meteo](https://open-meteo.com/) to retrieve weather information without requiring an API key.

### Project Management

Project tasks and development progress were organized and tracked using Jira, following an Agile workflow.
![](/screenshoots/jira.png)


### presentation 

[canva presentation link](https://canva.link/bpd7cjgojfn2r54)

[deployed in github pages ](https://iaboudou.github.io/FloraDesk/)
